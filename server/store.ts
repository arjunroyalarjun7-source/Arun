import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  COURSE_CATEGORIES,
  type AdminStats,
  type ContactMessage,
  type Course,
  type CourseCategory,
  type StudentProfile,
} from '../shared/types.ts';
import { SEED_COURSES } from './seedCourses.ts';

export interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface DatabaseState {
  courses: Course[];
  students: StudentProfile[];
  contacts: ContactMessage[];
  adminCredential: AdminCredential | null;
}

const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', '.data')
  : path.resolve(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'futureway-db.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

function ensureDirs(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
  } catch {
    // Ignore read-only filesystem errors; in-memory store stays active
  }
}

let dbState: DatabaseState | null = null;

function persistState(state: DatabaseState): void {
  try {
    ensureDirs();
    const tmpFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf8');
    fs.renameSync(tmpFile, DB_FILE);
  } catch {
    // Keep in-memory state active if filesystem is read-only
  }
}

export function loadDatabase(): DatabaseState {
  if (dbState) {
    return dbState;
  }
  ensureDirs();
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<DatabaseState>;
      dbState = {
        courses: Array.isArray(parsed.courses) && parsed.courses.length > 0 ? parsed.courses : [...SEED_COURSES],
        students: Array.isArray(parsed.students) ? parsed.students : [],
        contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
        adminCredential: parsed.adminCredential ?? null,
      };
      return dbState;
    } catch {
      // Fallback to clean seed if file is unreadable
    }
  }

  dbState = {
    courses: [...SEED_COURSES],
    students: [],
    contacts: [],
    adminCredential: null,
  };
  persistState(dbState);
  return dbState;
}

export function normalizeIndianMobile(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  let digits = cleaned;
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return digits;
}

export function isValidCourseCategory(value: unknown): value is CourseCategory {
  return typeof value === 'string' && (COURSE_CATEGORIES as readonly string[]).includes(value);
}

export function getCourses(category?: string, queryText?: string): Course[] {
  const db = loadDatabase();
  let list = db.courses;
  if (category && isValidCourseCategory(category.toUpperCase())) {
    const upper = category.toUpperCase() as CourseCategory;
    list = list.filter((c) => c.category === upper);
  }
  if (queryText && queryText.trim().length > 0) {
    const q = queryText.trim().toLowerCase();
    list = list.filter((c) => {
      return (
        c.title.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.entranceExams.some((e) => e.toLowerCase().includes(q)) ||
        c.careerOpportunities.some((car) => car.toLowerCase().includes(q)) ||
        c.requiredSubjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }
  return list;
}

export function getCourseBySlug(slug: string): Course | undefined {
  const db = loadDatabase();
  return db.courses.find((c) => c.slug === slug || c.id === slug);
}

export function createCourse(course: Course): Course {
  const db = loadDatabase();
  db.courses.unshift(course);
  persistState(db);
  return course;
}

export function updateCourse(id: string, patch: Partial<Course>): Course | null {
  const db = loadDatabase();
  const idx = db.courses.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  const existing = db.courses[idx];
  const updated: Course = {
    ...existing,
    ...patch,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  db.courses[idx] = updated;
  persistState(db);
  return updated;
}

export function deleteCourse(id: string): boolean {
  const db = loadDatabase();
  const initialLen = db.courses.length;
  db.courses = db.courses.filter((c) => c.id !== id);
  if (db.courses.length === initialLen) return false;
  persistState(db);
  return true;
}

export function registerOrUpdateStudent(
  fullName: string,
  mobile: string,
  courseCategory: CourseCategory,
): StudentProfile {
  const db = loadDatabase();
  const now = new Date().toISOString();
  const existingIdx = db.students.findIndex((s) => s.mobile === mobile);

  if (existingIdx !== -1) {
    const current = db.students[existingIdx];
    const updated: StudentProfile = {
      ...current,
      fullName: fullName.trim(),
      courseCategory,
      lastActiveAt: now,
    };
    db.students[existingIdx] = updated;
    persistState(db);
    return updated;
  }

  const codeNumber = 1001 + db.students.length;
  const created: StudentProfile = {
    id: crypto.randomUUID(),
    studentCode: `FW-${codeNumber}`,
    fullName: fullName.trim(),
    mobile,
    courseCategory,
    savedCourseIds: [],
    recentCourseIds: [],
    createdAt: now,
    lastActiveAt: now,
  };
  db.students.unshift(created);
  persistState(db);
  return created;
}

export function findStudentForLogin(fullName: string, mobile: string): StudentProfile | null {
  const db = loadDatabase();
  const targetName = fullName.trim().toLowerCase();
  const student = db.students.find(
    (s) => s.mobile === mobile && s.fullName.trim().toLowerCase() === targetName,
  );
  if (!student) return null;
  student.lastActiveAt = new Date().toISOString();
  persistState(db);
  return student;
}

export function getStudentById(studentId: string): StudentProfile | null {
  const db = loadDatabase();
  return db.students.find((s) => s.id === studentId) ?? null;
}

export function toggleStudentSavedCourse(studentId: string, courseId: string): StudentProfile | null {
  const db = loadDatabase();
  const student = db.students.find((s) => s.id === studentId);
  if (!student) return null;
  const exists = student.savedCourseIds.includes(courseId);
  student.savedCourseIds = exists
    ? student.savedCourseIds.filter((id) => id !== courseId)
    : [courseId, ...student.savedCourseIds].slice(0, 50);
  student.lastActiveAt = new Date().toISOString();
  persistState(db);
  return student;
}

export function recordStudentRecentCourse(studentId: string, courseId: string): StudentProfile | null {
  const db = loadDatabase();
  const student = db.students.find((s) => s.id === studentId);
  if (!student) return null;
  student.recentCourseIds = [
    courseId,
    ...student.recentCourseIds.filter((id) => id !== courseId),
  ].slice(0, 12);
  student.lastActiveAt = new Date().toISOString();
  persistState(db);
  return student;
}

export function getStudentsForAdmin(category?: string, queryText?: string): StudentProfile[] {
  const db = loadDatabase();
  let list = db.students;
  if (category && category !== 'ALL' && isValidCourseCategory(category.toUpperCase())) {
    const upper = category.toUpperCase() as CourseCategory;
    list = list.filter((s) => s.courseCategory === upper);
  }
  if (queryText && queryText.trim().length > 0) {
    const q = queryText.trim().toLowerCase();
    list = list.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.mobile.includes(q) ||
        s.studentCode.toLowerCase().includes(q),
    );
  }
  return list;
}

export function addContactMessage(input: {
  name: string;
  email: string;
  mobile?: string;
  stream?: string;
  message: string;
}): ContactMessage {
  const db = loadDatabase();
  const record: ContactMessage = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: input.email.trim(),
    mobile: input.mobile?.trim(),
    stream: input.stream?.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };
  db.contacts.unshift(record);
  persistState(db);
  return record;
}

export function getAdminStats(): AdminStats {
  const db = loadDatabase();
  const categoryBreakdown: Record<CourseCategory, number> = {
    BIPC: 0,
    MPC: 0,
    POLYTECHNIC: 0,
    HEC: 0,
    MEC: 0,
    CEC: 0,
  };
  const coursesByCategory: Record<CourseCategory, number> = {
    BIPC: 0,
    MPC: 0,
    POLYTECHNIC: 0,
    HEC: 0,
    MEC: 0,
    CEC: 0,
  };

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  let recentRegistrations7Days = 0;

  for (const s of db.students) {
    if (isValidCourseCategory(s.courseCategory)) {
      categoryBreakdown[s.courseCategory] += 1;
    }
    if (new Date(s.createdAt).getTime() >= sevenDaysAgo) {
      recentRegistrations7Days += 1;
    }
  }

  for (const c of db.courses) {
    if (isValidCourseCategory(c.category)) {
      coursesByCategory[c.category] += 1;
    }
  }

  return {
    totalStudents: db.students.length,
    totalCourses: db.courses.length,
    totalContacts: db.contacts.length,
    categoryBreakdown,
    coursesByCategory,
    recentRegistrations7Days,
  };
}

// --- Security & Password / Token Helpers ---

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

export function hashPasswordScrypt(password: string): AdminCredential {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return {
    salt,
    hash,
    claimedAt: new Date().toISOString(),
  };
}

export function verifyPasswordScrypt(password: string, cred: AdminCredential): boolean {
  const derived = crypto.scryptSync(password, cred.salt, 64);
  const stored = Buffer.from(cred.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function timingSafeEqualString(a: string, b: string): boolean {
  const da = crypto.createHash('sha256').update(a).digest();
  const db = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(da, db);
}

export function getAdminAuthStatus(): { configuredByEnv: boolean; setupRequired: boolean } {
  const envPasscode = (process.env.ADMIN_PASSCODE ?? '').trim();
  if (envPasscode.length > 0) {
    return { configuredByEnv: true, setupRequired: false };
  }
  const db = loadDatabase();
  return {
    configuredByEnv: false,
    setupRequired: db.adminCredential === null,
  };
}

export function claimFirstRunAdminPassword(password: string): { ok: boolean; error?: string } {
  const envPasscode = (process.env.ADMIN_PASSCODE ?? '').trim();
  if (envPasscode.length > 0) {
    return { ok: false, error: 'Admin passcode is configured via environment settings.' };
  }
  const db = loadDatabase();
  if (db.adminCredential !== null) {
    return { ok: false, error: 'Admin password has already been claimed.' };
  }
  if (password.length < 8 || password.length > 128) {
    return { ok: false, error: 'Password must be between 8 and 128 characters.' };
  }
  db.adminCredential = hashPasswordScrypt(password);
  persistState(db);
  return { ok: true };
}

export function verifyAdminPassword(password: string): boolean {
  const envPasscode = (process.env.ADMIN_PASSCODE ?? '').trim();
  if (envPasscode.length > 0) {
    return timingSafeEqualString(password, envPasscode);
  }
  const db = loadDatabase();
  if (!db.adminCredential) {
    return false;
  }
  return verifyPasswordScrypt(password, db.adminCredential);
}

export interface TokenPayload {
  role: 'admin' | 'student';
  sub: string;
  exp: number;
}

export function signAuthToken(role: 'admin' | 'student', sub: string, ttlMs = 12 * 60 * 60 * 1000): string {
  const payload: TokenPayload = {
    role,
    sub,
    exp: Date.now() + ttlMs,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAuthToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  if (!timingSafeEqualString(sig, expectedSig)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (!payload.exp || Date.now() > payload.exp) return null;
    if (payload.role !== 'admin' && payload.role !== 'student') return null;
    return payload;
  } catch {
    return null;
  }
}
