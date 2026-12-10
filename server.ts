import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { COURSE_CATEGORIES, type Course, type CourseCategory, type VideoResource } from './shared/types.ts';
import { CATEGORY_IMAGES, CATEGORY_META } from './server/data/categories.ts';
import { buildCourse } from './server/data/courseBuilder.ts';
import {
  UPLOADS_DIR,
  addContactMessage,
  claimFirstRunAdminPassword,
  createCourse,
  deleteCourse,
  findStudentForLogin,
  getAdminAuthStatus,
  getAdminStats,
  getCourseBySlug,
  getCourses,
  getStudentById,
  getStudentsForAdmin,
  isValidCourseCategory,
  loadDatabase,
  normalizeIndianMobile,
  recordStudentRecentCourse,
  registerOrUpdateStudent,
  signAuthToken,
  toggleStudentSavedCourse,
  updateCourse,
  verifyAdminPassword,
  verifyAuthToken,
} from './server/store.ts';

dotenv.config();

const PORT = 3000;
const app = express();

app.set('trust proxy', 1);
app.use(express.json({ limit: '5mb' }));

// Initialize persistent database on boot
loadDatabase();

interface AuthedRequest extends Request {
  authPayload?: {
    role: 'admin' | 'student';
    sub: string;
  };
}

function extractBearer(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  return header.slice(7).trim();
}

function requireStudent(req: AuthedRequest, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!token) {
    res.status(401).json({ error: 'Student authentication required.' });
    return;
  }
  const payload = verifyAuthToken(token);
  if (!payload || payload.role !== 'student') {
    res.status(401).json({ error: 'Invalid or expired student session.' });
    return;
  }
  req.authPayload = { role: payload.role, sub: payload.sub };
  next();
}

function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!token) {
    res.status(401).json({ error: 'Administrator authentication required.' });
    return;
  }
  const payload = verifyAuthToken(token);
  if (!payload || payload.role !== 'admin') {
    res.status(403).json({ error: 'Administrator access denied.' });
    return;
  }
  req.authPayload = { role: payload.role, sub: payload.sub };
  next();
}

function isSafeImageUrl(url: string): boolean {
  if (url.startsWith('/src/assets/images/') || url.startsWith('/uploads/')) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'm.youtube.com') {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const match = url.pathname.match(/\/(?:embed|shorts)\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[1];
    }
  } catch {
    return null;
  }
  return null;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
}

function cleanStringArray(val: unknown, maxItems = 15): string[] {
  if (Array.isArray(val)) {
    return val
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter((s) => s.length > 0)
      .slice(0, maxItems);
  }
  if (typeof val === 'string') {
    return val
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .slice(0, maxItems);
  }
  return [];
}

// --- Public API Routes ---

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', platform: 'FUTURE WAY' });
});

app.get('/api/categories', (_req, res) => {
  const allCourses = getCourses();
  const categories = COURSE_CATEGORIES.map((catId) => {
    const meta = CATEGORY_META[catId];
    const count = allCourses.filter((c) => c.category === catId).length;
    return {
      ...meta,
      courseCount: count,
    };
  });
  res.json({ categories });
});

app.get('/api/courses', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const q = typeof req.query.q === 'string' ? req.query.q : undefined;
  const courses = getCourses(category, q);
  res.json({ courses });
});

app.get('/api/courses/:slug', (req, res) => {
  const course = getCourseBySlug(req.params.slug);
  if (!course) {
    res.status(404).json({ error: 'Course not found.' });
    return;
  }
  const all = getCourses(course.category);
  const related = course.relatedCourseSlugs
    .map((slug) => getCourseBySlug(slug))
    .filter((c): c is Course => Boolean(c));
  const fallbackRelated =
    related.length > 0 ? related : all.filter((c) => c.id !== course.id).slice(0, 3);
  res.json({ course, relatedCourses: fallbackRelated });
});

app.post('/api/contact', (req, res) => {
  const { name, email, mobile, stream, message } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    res.status(400).json({ error: 'Please provide your full name (2-80 characters).' });
    return;
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 1500) {
    res.status(400).json({ error: 'Please enter a message between 10 and 1500 characters.' });
    return;
  }
  let normalizedMobile: string | undefined;
  if (typeof mobile === 'string' && mobile.trim().length > 0) {
    const valid = normalizeIndianMobile(mobile);
    if (!valid) {
      res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
      return;
    }
    normalizedMobile = valid;
  }

  const saved = addContactMessage({
    name,
    email,
    mobile: normalizedMobile,
    stream: typeof stream === 'string' ? stream : undefined,
    message,
  });
  res.status(201).json({ message: 'Thank you for reaching out. Our guidance team has recorded your inquiry.', id: saved.id });
});

// --- Student Registration & Session Routes ---

app.post('/api/students/register', (req, res) => {
  const { fullName, mobile, courseCategory } = req.body ?? {};

  if (typeof fullName !== 'string' || fullName.trim().length < 2 || fullName.trim().length > 80) {
    res.status(400).json({ error: 'Please enter the student full name (2 to 80 characters).' });
    return;
  }
  if (!/^[a-zA-Z\s.'-]+$/.test(fullName.trim())) {
    res.status(400).json({ error: 'Student name may only contain letters, spaces, periods, hyphens, or apostrophes.' });
    return;
  }
  if (typeof mobile !== 'string') {
    res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
    return;
  }
  const normalizedMobile = normalizeIndianMobile(mobile);
  if (!normalizedMobile) {
    res.status(400).json({
      error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
    });
    return;
  }
  const upperCat = typeof courseCategory === 'string' ? courseCategory.toUpperCase() : '';
  if (!isValidCourseCategory(upperCat)) {
    res.status(400).json({ error: 'Please select one of the six supported courses.' });
    return;
  }

  const student = registerOrUpdateStudent(fullName, normalizedMobile, upperCat);
  const token = signAuthToken('student', student.id);

  res.status(201).json({
    token,
    student,
  });
});

app.post('/api/students/login', (req, res) => {
  const { fullName, mobile } = req.body ?? {};
  if (typeof fullName !== 'string' || typeof mobile !== 'string') {
    res.status(400).json({ error: 'Full name and mobile number are required.' });
    return;
  }
  const normalizedMobile = normalizeIndianMobile(mobile);
  if (!normalizedMobile || fullName.trim().length < 2) {
    res.status(401).json({ error: 'No matching student registration found. Please verify your name and mobile number or register below.' });
    return;
  }
  const student = findStudentForLogin(fullName, normalizedMobile);
  if (!student) {
    res.status(401).json({ error: 'No matching student registration found. Please verify your name and mobile number or register below.' });
    return;
  }
  const token = signAuthToken('student', student.id);
  res.json({ token, student });
});

app.get('/api/student/me', requireStudent, (req: AuthedRequest, res) => {
  const student = getStudentById(req.authPayload!.sub);
  if (!student) {
    res.status(404).json({ error: 'Student profile not found.' });
    return;
  }
  res.json({ student });
});

app.post('/api/student/saved-courses', requireStudent, (req: AuthedRequest, res) => {
  const { courseId } = req.body ?? {};
  if (typeof courseId !== 'string' || !courseId.trim()) {
    res.status(400).json({ error: 'Valid courseId is required.' });
    return;
  }
  const updated = toggleStudentSavedCourse(req.authPayload!.sub, courseId.trim());
  if (!updated) {
    res.status(404).json({ error: 'Student profile not found.' });
    return;
  }
  res.json({ student: updated });
});

app.post('/api/student/recent-courses', requireStudent, (req: AuthedRequest, res) => {
  const { courseId } = req.body ?? {};
  if (typeof courseId !== 'string' || !courseId.trim()) {
    res.status(400).json({ error: 'Valid courseId is required.' });
    return;
  }
  const updated = recordStudentRecentCourse(req.authPayload!.sub, courseId.trim());
  if (!updated) {
    res.status(404).json({ error: 'Student profile not found.' });
    return;
  }
  res.json({ student: updated });
});

// --- Admin Authentication & Management Routes ---

app.get('/api/admin/status', (_req, res) => {
  res.json(getAdminAuthStatus());
});

app.post('/api/admin/setup', (req, res) => {
  const { password } = req.body ?? {};
  if (typeof password !== 'string') {
    res.status(400).json({ error: 'Password is required.' });
    return;
  }
  const result = claimFirstRunAdminPassword(password);
  if (!result.ok) {
    res.status(400).json({ error: result.error });
    return;
  }
  const token = signAuthToken('admin', 'admin-primary');
  res.status(201).json({ token, message: 'Admin credentials claimed securely.' });
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body ?? {};
  if (typeof password !== 'string' || password.length === 0) {
    res.status(400).json({ error: 'Admin password is required.' });
    return;
  }
  const status = getAdminAuthStatus();
  if (status.setupRequired) {
    res.status(403).json({ error: 'Admin password has not been claimed yet. Complete first-run setup.' });
    return;
  }
  if (!verifyAdminPassword(password)) {
    res.status(401).json({ error: 'Invalid administrator credentials.' });
    return;
  }
  const token = signAuthToken('admin', 'admin-primary');
  res.json({ token });
});

app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  res.json({ stats: getAdminStats() });
});

app.get('/api/admin/students', requireAdmin, (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const q = typeof req.query.q === 'string' ? req.query.q : undefined;
  const students = getStudentsForAdmin(category, q);
  res.json({ students });
});

app.post('/api/admin/upload-image', requireAdmin, (req, res) => {
  const { dataUrl } = req.body ?? {};
  if (typeof dataUrl !== 'string') {
    res.status(400).json({ error: 'Image dataUrl is required.' });
    return;
  }
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    res.status(400).json({ error: 'Only PNG, JPEG, or WEBP base64 images are permitted.' });
    return;
  }
  const extHint = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
    res.status(400).json({ error: 'Image must be between 1 byte and 3 MB.' });
    return;
  }

  // Verify magic bytes
  const isPng = buffer.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  const isJpg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isWebp =
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP';

  if (!isPng && !isJpg && !isWebp) {
    res.status(400).json({ error: 'Uploaded file signature does not match PNG, JPEG, or WEBP.' });
    return;
  }

  const finalExt = isPng ? 'png' : isWebp ? 'webp' : extHint === 'jpg' ? 'jpg' : 'jpg';
  const filename = `${crypto.randomUUID()}.${finalExt}`;
  const destPath = path.resolve(UPLOADS_DIR, filename);
  if (!destPath.startsWith(UPLOADS_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(destPath, buffer);
  res.status(201).json({ imageUrl: `/uploads/${filename}` });
});

app.post('/api/admin/courses', requireAdmin, (req, res) => {
  const body = req.body ?? {};
  const categoryUpper = typeof body.category === 'string' ? body.category.toUpperCase() : '';
  if (!isValidCourseCategory(categoryUpper)) {
    res.status(400).json({ error: 'Valid course category (BIPC, MPC, POLYTECHNIC, HEC, MEC, CEC) is required.' });
    return;
  }
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const shortName = typeof body.shortName === 'string' ? body.shortName.trim() : '';
  const subtitle = typeof body.subtitle === 'string' ? body.subtitle.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const eligibility = typeof body.eligibility === 'string' ? body.eligibility.trim() : '';
  const duration = typeof body.duration === 'string' ? body.duration.trim() : '';

  if (title.length < 3 || description.length < 15 || eligibility.length < 10 || duration.length < 2) {
    res.status(400).json({ error: 'Please complete title, description, eligibility, and duration.' });
    return;
  }

  let bannerImage = CATEGORY_IMAGES[categoryUpper as CourseCategory];
  if (typeof body.bannerImage === 'string' && body.bannerImage.trim().length > 0) {
    if (!isSafeImageUrl(body.bannerImage.trim())) {
      res.status(400).json({ error: 'Invalid banner image URL. Use an uploaded image or https:// URL.' });
      return;
    }
    bannerImage = body.bannerImage.trim();
  }

  const videos = Array.isArray(body.videoResources)
    ? body.videoResources
        .map((v: Record<string, unknown>): VideoResource | null => {
          const ytId = typeof v.youtubeId === 'string' ? extractYouTubeId(v.youtubeId) : null;
          if (!ytId) return null;
          return {
            title: typeof v.title === 'string' && v.title.trim() ? v.title.trim() : `${title} Video Guide`,
            channel: typeof v.channel === 'string' && v.channel.trim() ? v.channel.trim() : 'External YouTube Educational Resource',
            youtubeId: ytId,
            durationLabel: typeof v.durationLabel === 'string' && v.durationLabel.trim() ? v.durationLabel.trim() : 'Video',
            topicNote: typeof v.topicNote === 'string' && v.topicNote.trim() ? v.topicNote.trim() : 'External educational guidance resource.',
          };
        })
        .filter((v: VideoResource | null): v is VideoResource => v !== null)
    : [];

  const baseSlug = slugify(title) || `course-${Date.now()}`;
  const uniqueSlug = getCourseBySlug(baseSlug) ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const newCourse = buildCourse({
    id: `custom-${crypto.randomUUID().slice(0, 8)}`,
    slug: uniqueSlug,
    category: categoryUpper,
    title,
    shortName: shortName || title.slice(0, 24),
    subtitle: subtitle || `${categoryUpper} Higher Education Pathway`,
    bannerImage,
    description,
    eligibility,
    eligibilityVerificationNote:
      typeof body.eligibilityVerificationNote === 'string' && body.eligibilityVerificationNote.trim()
        ? body.eligibilityVerificationNote.trim()
        : 'Verify exact eligibility against current university and regulatory body admission notifications.',
    requiredSubjects: cleanStringArray(body.requiredSubjects).length > 0 ? cleanStringArray(body.requiredSubjects) : ['As per university notification'],
    duration,
    entranceExams: cleanStringArray(body.entranceExams).length > 0 ? cleanStringArray(body.entranceExams) : ['Merit / University Entrance'],
    admissionProcess:
      cleanStringArray(body.admissionProcess).length > 0
        ? cleanStringArray(body.admissionProcess)
        : ['Apply through official admission portal', 'Complete document verification and counseling'],
    topColleges: Array.isArray(body.topColleges) && body.topColleges.length > 0
      ? body.topColleges
      : [{ name: 'Leading Central & State Universities', location: 'India', type: 'Government' }],
    careerOpportunities:
      cleanStringArray(body.careerOpportunities).length > 0
        ? cleanStringArray(body.careerOpportunities)
        : ['Domain Specialist', 'Research & Industry Associate'],
    salaryInfo: {
      entryLevel: typeof body.entryLevelSalary === 'string' && body.entryLevelSalary.trim() ? body.entryLevelSalary.trim() : 'INR 3.5 – 6.5 LPA',
      midCareer: typeof body.midCareerSalary === 'string' && body.midCareerSalary.trim() ? body.midCareerSalary.trim() : 'INR 8.0 – 18.0 LPA',
    },
    higherEducationOptions:
      cleanStringArray(body.higherEducationOptions).length > 0
        ? cleanStringArray(body.higherEducationOptions)
        : ['Postgraduate Master Degree', 'Professional Certifications'],
    relatedCourseSlugs: [],
    videoResources: videos,
    featured: Boolean(body.featured),
  });

  const saved = createCourse(newCourse);
  res.status(201).json({ course: saved });
});

app.put('/api/admin/courses/:id', requireAdmin, (req, res) => {
  const body = req.body ?? {};
  const patch: Partial<Course> = {};

  if (typeof body.category === 'string') {
    const upper = body.category.toUpperCase();
    if (!isValidCourseCategory(upper)) {
      res.status(400).json({ error: 'Invalid course category.' });
      return;
    }
    patch.category = upper;
  }
  if (typeof body.title === 'string' && body.title.trim().length >= 3) patch.title = body.title.trim();
  if (typeof body.shortName === 'string' && body.shortName.trim().length >= 2) patch.shortName = body.shortName.trim();
  if (typeof body.subtitle === 'string' && body.subtitle.trim().length >= 3) patch.subtitle = body.subtitle.trim();
  if (typeof body.description === 'string' && body.description.trim().length >= 10) patch.description = body.description.trim();
  if (typeof body.eligibility === 'string' && body.eligibility.trim().length >= 5) patch.eligibility = body.eligibility.trim();
  if (typeof body.eligibilityVerificationNote === 'string' && body.eligibilityVerificationNote.trim().length >= 5) {
    patch.eligibilityVerificationNote = body.eligibilityVerificationNote.trim();
  }
  if (typeof body.duration === 'string' && body.duration.trim().length >= 2) patch.duration = body.duration.trim();
  if (typeof body.bannerImage === 'string' && body.bannerImage.trim().length > 0) {
    if (!isSafeImageUrl(body.bannerImage.trim())) {
      res.status(400).json({ error: 'Invalid banner image URL.' });
      return;
    }
    patch.bannerImage = body.bannerImage.trim();
    patch.galleryImages = [body.bannerImage.trim(), '/src/assets/images/hero_campus_students_1796920185396.jpg'];
  }
  if (body.requiredSubjects !== undefined) patch.requiredSubjects = cleanStringArray(body.requiredSubjects);
  if (body.entranceExams !== undefined) patch.entranceExams = cleanStringArray(body.entranceExams);
  if (body.admissionProcess !== undefined) patch.admissionProcess = cleanStringArray(body.admissionProcess);
  if (body.careerOpportunities !== undefined) patch.careerOpportunities = cleanStringArray(body.careerOpportunities);
  if (body.higherEducationOptions !== undefined) patch.higherEducationOptions = cleanStringArray(body.higherEducationOptions);
  if (typeof body.entryLevelSalary === 'string' || typeof body.midCareerSalary === 'string') {
    const existing = getCourseBySlug(req.params.id);
    patch.salaryInfo = {
      entryLevel: typeof body.entryLevelSalary === 'string' && body.entryLevelSalary.trim()
        ? body.entryLevelSalary.trim()
        : existing?.salaryInfo.entryLevel ?? 'INR 3.5 – 6.5 LPA',
      midCareer: typeof body.midCareerSalary === 'string' && body.midCareerSalary.trim()
        ? body.midCareerSalary.trim()
        : existing?.salaryInfo.midCareer ?? 'INR 8.0 – 18.0 LPA',
      disclaimer: existing?.salaryInfo.disclaimer ?? 'Indicative range across India; varies by institution and employer.',
    };
  }
  if (Array.isArray(body.videoResources)) {
    patch.videoResources = body.videoResources
      .map((v: Record<string, unknown>): VideoResource | null => {
        const ytId = typeof v.youtubeId === 'string' ? extractYouTubeId(v.youtubeId) : null;
        if (!ytId) return null;
        return {
          title: typeof v.title === 'string' && v.title.trim() ? v.title.trim() : 'Educational Career Video',
          channel: typeof v.channel === 'string' && v.channel.trim() ? v.channel.trim() : 'External YouTube Resource',
          youtubeId: ytId,
          durationLabel: typeof v.durationLabel === 'string' && v.durationLabel.trim() ? v.durationLabel.trim() : 'Video',
          topicNote: typeof v.topicNote === 'string' && v.topicNote.trim() ? v.topicNote.trim() : 'External educational guidance resource.',
        };
      })
      .filter((v: VideoResource | null): v is VideoResource => v !== null);
  }

  const updated = updateCourse(req.params.id, patch);
  if (!updated) {
    res.status(404).json({ error: 'Course not found.' });
    return;
  }
  res.json({ course: updated });
});

app.delete('/api/admin/courses/:id', requireAdmin, (req, res) => {
  const deleted = deleteCourse(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Course not found.' });
    return;
  }
  res.json({ deleted: true });
});

// Serve safely uploaded course images with strict path confinement
app.get('/uploads/:filename', (req, res) => {
  const safeName = path.basename(req.params.filename);
  if (!/^[a-zA-Z0-9_-]+\.(png|jpg|webp)$/.test(safeName)) {
    res.status(400).json({ error: 'Invalid filename.' });
    return;
  }
  const resolved = path.resolve(UPLOADS_DIR, safeName);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
    res.status(404).json({ error: 'Image not found.' });
    return;
  }
  const ext = path.extname(safeName).slice(1);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg');
  res.sendFile(resolved);
});

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FUTURE WAY server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
