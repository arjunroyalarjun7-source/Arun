import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BookPlus,
  Edit3,
  ImagePlus,
  KeyRound,
  LogOut,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  COURSE_CATEGORIES,
  type AdminStats,
  type Course,
  type CourseCategory,
  type StudentProfile,
} from '../../shared/types.ts';
import { SmartImage } from '../components/SmartImage.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { apiRequest } from '../lib/api.ts';

interface CourseFormState {
  id?: string;
  category: CourseCategory;
  title: string;
  shortName: string;
  subtitle: string;
  bannerImage: string;
  description: string;
  eligibility: string;
  eligibilityVerificationNote: string;
  requiredSubjects: string;
  duration: string;
  entranceExams: string;
  admissionProcess: string;
  careerOpportunities: string;
  higherEducationOptions: string;
  entryLevelSalary: string;
  midCareerSalary: string;
  videoTitle: string;
  videoUrl: string;
}

const EMPTY_COURSE_FORM: CourseFormState = {
  category: 'BIPC',
  title: '',
  shortName: '',
  subtitle: '',
  bannerImage: '',
  description: '',
  eligibility: '',
  eligibilityVerificationNote:
    'Verify exact eligibility against current university and regulatory body admission notifications.',
  requiredSubjects: '',
  duration: '3 Years',
  entranceExams: '',
  admissionProcess: '',
  careerOpportunities: '',
  higherEducationOptions: '',
  entryLevelSalary: 'INR 4.0 – 7.0 LPA',
  midCareerSalary: 'INR 9.0 – 20.0 LPA',
  videoTitle: '',
  videoUrl: '',
};

export function AdminDashboardPage() {
  const { adminToken, setAdminSession } = useAuth();

  const [authStatus, setAuthStatus] = useState<{
    configuredByEnv: boolean;
    setupRequired: boolean;
  } | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'students' | 'courses'>('students');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [studentSearch, setStudentSearch] = useState('');
  const [studentFilterCat, setStudentFilterCat] = useState<'ALL' | CourseCategory>('ALL');

  const [courses, setCourses] = useState<Course[]>([]);
  const [courseFilterCat, setCourseFilterCat] = useState<'ALL' | CourseCategory>('ALL');
  const [courseSearch, setCourseSearch] = useState('');

  const [showCourseModal, setShowCourseModal] = useState(false);
  const [courseForm, setCourseForm] = useState<CourseFormState>(EMPTY_COURSE_FORM);
  const [courseFormError, setCourseFormError] = useState<string | null>(null);
  const [savingCourse, setSavingCourse] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    apiRequest<{ configuredByEnv: boolean; setupRequired: boolean }>('/api/admin/status')
      .then(setAuthStatus)
      .catch(() => setAuthStatus({ configuredByEnv: false, setupRequired: false }));
  }, []);

  const fetchAdminData = useCallback(async () => {
    if (!adminToken) return;
    try {
      const [statsRes, studentsRes, coursesRes] = await Promise.all([
        apiRequest<{ stats: AdminStats }>('/api/admin/stats', { token: adminToken }),
        apiRequest<{ students: StudentProfile[] }>(
          `/api/admin/students?category=${studentFilterCat}&q=${encodeURIComponent(studentSearch)}`,
          { token: adminToken },
        ),
        apiRequest<{ courses: Course[] }>(
          `/api/courses${courseFilterCat !== 'ALL' ? `?category=${courseFilterCat}` : ''}`,
        ),
      ]);
      setStats(statsRes.stats);
      setStudents(studentsRes.students);
      setCourses(coursesRes.courses);
    } catch {
      // Session expired or invalid
    }
  }, [adminToken, studentFilterCat, studentSearch, courseFilterCat]);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 8) {
      setAuthError('Admin password must be at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await apiRequest<{ token: string }>('/api/admin/setup', {
        method: 'POST',
        body: JSON.stringify({ password: passwordInput }),
      });
      setAdminSession(res.token);
      setAuthStatus({ configuredByEnv: false, setupRequired: false });
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to complete setup.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await apiRequest<{ token: string }>('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password: passwordInput }),
      });
      setAdminSession(res.token);
      setPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Invalid administrator credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const openAddCourse = () => {
    setCourseForm({
      ...EMPTY_COURSE_FORM,
      category: courseFilterCat === 'ALL' ? 'BIPC' : courseFilterCat,
    });
    setCourseFormError(null);
    setShowCourseModal(true);
  };

  const openEditCourse = (c: Course) => {
    setCourseForm({
      id: c.id,
      category: c.category,
      title: c.title,
      shortName: c.shortName,
      subtitle: c.subtitle,
      bannerImage: c.bannerImage,
      description: c.description,
      eligibility: c.eligibility,
      eligibilityVerificationNote: c.eligibilityVerificationNote,
      requiredSubjects: c.requiredSubjects.join(', '),
      duration: c.duration,
      entranceExams: c.entranceExams.join(', '),
      admissionProcess: c.admissionProcess.join('\n'),
      careerOpportunities: c.careerOpportunities.join(', '),
      higherEducationOptions: c.higherEducationOptions.join(', '),
      entryLevelSalary: c.salaryInfo.entryLevel,
      midCareerSalary: c.salaryInfo.midCareer,
      videoTitle: c.videoResources[0]?.title ?? '',
      videoUrl: c.videoResources[0]?.youtubeId
        ? `https://www.youtube.com/watch?v=${c.videoResources[0].youtubeId}`
        : '',
    });
    setCourseFormError(null);
    setShowCourseModal(true);
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !adminToken) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setCourseFormError('Please upload a PNG, JPEG, or WEBP image.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setCourseFormError('Image file size must be under 3 MB.');
      return;
    }

    setUploadingImage(true);
    setCourseFormError(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });

      const res = await apiRequest<{ imageUrl: string }>('/api/admin/upload-image', {
        method: 'POST',
        token: adminToken,
        body: JSON.stringify({ dataUrl }),
      });
      setCourseForm((prev) => ({ ...prev, bannerImage: res.imageUrl }));
    } catch (err) {
      setCourseFormError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setCourseFormError(null);
    setSavingCourse(true);

    const videoResources =
      courseForm.videoUrl.trim().length > 0
        ? [
            {
              title: courseForm.videoTitle.trim() || `${courseForm.title} Overview`,
              channel: 'External YouTube Educational Resource',
              youtubeId: courseForm.videoUrl.trim(),
              durationLabel: 'Video',
              topicNote: 'Curated by FUTURE WAY administration.',
            },
          ]
        : [];

    const payload = {
      category: courseForm.category,
      title: courseForm.title,
      shortName: courseForm.shortName,
      subtitle: courseForm.subtitle,
      bannerImage: courseForm.bannerImage,
      description: courseForm.description,
      eligibility: courseForm.eligibility,
      eligibilityVerificationNote: courseForm.eligibilityVerificationNote,
      requiredSubjects: courseForm.requiredSubjects,
      duration: courseForm.duration,
      entranceExams: courseForm.entranceExams,
      admissionProcess: courseForm.admissionProcess,
      careerOpportunities: courseForm.careerOpportunities,
      higherEducationOptions: courseForm.higherEducationOptions,
      entryLevelSalary: courseForm.entryLevelSalary,
      midCareerSalary: courseForm.midCareerSalary,
      videoResources,
    };

    try {
      if (courseForm.id) {
        await apiRequest(`/api/admin/courses/${courseForm.id}`, {
          method: 'PUT',
          token: adminToken,
          body: JSON.stringify(payload),
        });
      } else {
        await apiRequest('/api/admin/courses', {
          method: 'POST',
          token: adminToken,
          body: JSON.stringify(payload),
        });
      }
      setShowCourseModal(false);
      await fetchAdminData();
    } catch (err) {
      setCourseFormError(err instanceof Error ? err.message : 'Unable to save course.');
    } finally {
      setSavingCourse(false);
    }
  };

  const handleDeleteCourse = async (course: Course) => {
    if (!adminToken) return;
    try {
      await apiRequest(`/api/admin/courses/${course.id}`, {
        method: 'DELETE',
        token: adminToken,
      });
      await fetchAdminData();
    } catch {
      // Ignore error
    }
  };

  // --- Unauthenticated Login / First-Run Setup Gate ---
  if (!adminToken) {
    const isSetup = authStatus?.setupRequired;

    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center">
              {isSetup ? <KeyRound className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                {isSetup ? 'Claim Admin Password' : 'Administrator Login'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                FUTURE WAY Management Console
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isSetup
              ? 'No administrator password has been configured yet. Create your administrator password now to secure student records and course management.'
              : 'Authorized administrators only. Enter your administrator passcode to view registered student records and manage courses.'}
          </p>

          {authError && (
            <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-sm text-red-700 dark:text-red-300">
              {authError}
            </div>
          )}

          <form onSubmit={isSetup ? handleFirstRunSetup : handleAdminLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
              >
                {isSetup ? 'Create Admin Password (min 8 chars)' : 'Administrator Passcode'}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {isSetup && (
              <div>
                <label
                  htmlFor="admin-password-confirm"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Confirm Admin Password
                </label>
                <input
                  id="admin-password-confirm"
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {authLoading
                ? 'Verifying...'
                : isSetup
                  ? 'Save Password & Enter Admin Portal'
                  : 'Sign In to Admin Portal'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredCourses = courses.filter((c) => {
    const q = courseSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.shortName.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q)
    );
  });

  const maxCategoryStudentCount = stats
    ? Math.max(1, ...COURSE_CATEGORIES.map((c) => stats.categoryBreakdown[c]))
    : 1;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-blue-700 dark:text-sky-400">
            Authorized Administration
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            FUTURE WAY Admin Dashboard
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setAdminSession(null)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:border-red-400 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* KPI Metrics Row */}
      {stats && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
              Total Registered Students
            </span>
            <span className="font-mono-tabular text-3xl font-bold text-slate-900 dark:text-white">
              {stats.totalStudents}
            </span>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
              Registrations (Last 7 Days)
            </span>
            <span className="font-mono-tabular text-3xl font-bold text-blue-700 dark:text-sky-400">
              {stats.recentRegistrations7Days}
            </span>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
              Published Course Guides
            </span>
            <span className="font-mono-tabular text-3xl font-bold text-slate-900 dark:text-white">
              {stats.totalCourses}
            </span>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
              Counseling Inquiries
            </span>
            <span className="font-mono-tabular text-3xl font-bold text-slate-900 dark:text-white">
              {stats.totalContacts}
            </span>
          </div>
        </section>
      )}

      {/* Stream Breakdown Statistics */}
      {stats && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Student Registrations &amp; Courses Across All Six Streams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURSE_CATEGORIES.map((cat) => {
              const studentCount = stats.categoryBreakdown[cat];
              const courseCount = stats.coursesByCategory[cat];
              const pct = Math.round((studentCount / maxCategoryStudentCount) * 100);
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {cat === 'POLYTECHNIC' ? 'Polytechnic' : cat}
                    </span>
                    <span className="font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                      {studentCount} students · {courseCount} courses
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-blue-700 dark:bg-sky-500 rounded-full transition-all duration-300"
                      style={{ width: `${studentCount > 0 ? Math.max(8, pct) : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Admin View Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('students')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'students'
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>Registered Students</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('courses')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'courses'
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookPlus className="w-4 h-4" aria-hidden="true" />
            <span>Manage Courses</span>
          </button>
        </div>

        {activeTab === 'courses' && (
          <button
            type="button"
            onClick={openAddCourse}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <BookPlus className="w-4 h-4" aria-hidden="true" />
            <span>Add New Course</span>
          </button>
        )}
      </div>

      {/* TAB 1: REGISTERED STUDENTS */}
      {activeTab === 'students' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Search student name, mobile, ID..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="admin-student-filter" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Stream:
              </label>
              <select
                id="admin-student-filter"
                value={studentFilterCat}
                onChange={(e) => setStudentFilterCat(e.target.value as 'ALL' | CourseCategory)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
              >
                <option value="ALL">All Categories</option>
                {COURSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'POLYTECHNIC' ? 'Polytechnic' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {students.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No student registrations match your current filter. Students who register on the homepage appear here immediately.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4 font-semibold">Student ID</th>
                    <th className="py-3 px-4 font-semibold">Student Name</th>
                    <th className="py-3 px-4 font-semibold">Mobile Number</th>
                    <th className="py-3 px-4 font-semibold">Selected Course</th>
                    <th className="py-3 px-4 font-semibold">Saved</th>
                    <th className="py-3 px-4 font-semibold">Registered On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {students.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-mono-tabular text-xs font-semibold text-blue-700 dark:text-sky-400">
                        {s.studentCode}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                        {s.fullName}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-slate-700 dark:text-slate-300">
                        +91 {s.mobile}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                        {s.courseCategory === 'POLYTECHNIC' ? 'Polytechnic' : s.courseCategory}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-slate-600 dark:text-slate-400">
                        {s.savedCourseIds.length}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                        {new Date(s.createdAt).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: MANAGE COURSES */}
      {activeTab === 'courses' && (
        <section className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCourseFilterCat('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  courseFilterCat === 'ALL'
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                All
              </button>
              {COURSE_CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCourseFilterCat(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    courseFilterCat === c
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {c === 'POLYTECHNIC' ? 'Polytechnic' : c}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Filter courses..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4 font-semibold">Course</th>
                    <th className="py-3 px-4 font-semibold">Stream</th>
                    <th className="py-3 px-4 font-semibold">Duration</th>
                    <th className="py-3 px-4 font-semibold">Videos</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredCourses.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-9 rounded-md overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800">
                            <SmartImage
                              src={c.bannerImage}
                              alt={c.shortName}
                              fallbackTitle={c.shortName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {c.title}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-md">
                              {c.subtitle}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-blue-700 dark:text-sky-400">
                        {c.category}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                        {c.duration.split('(')[0].trim()}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">
                        {c.videoResources.length}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditCourse(c)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 mr-2 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCourse(c)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 dark:border-red-900/60 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ADD / EDIT COURSE MODAL */}
      {showCourseModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <h2 id="course-modal-title" className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {courseForm.id ? 'Edit Course Details' : 'Add New Higher Education Course'}
              </h2>
              <button
                type="button"
                onClick={() => setShowCourseModal(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {courseFormError && (
              <div className="p-3 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-sm text-red-700 dark:text-red-300">
                {courseFormError}
              </div>
            )}

            <form onSubmit={handleSaveCourse} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Stream Category
                  </label>
                  <select
                    value={courseForm.category}
                    onChange={(e) =>
                      setCourseForm((p) => ({ ...p, category: e.target.value as CourseCategory }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    {COURSE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c === 'POLYTECHNIC' ? 'Polytechnic' : c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Course Duration
                  </label>
                  <input
                    type="text"
                    required
                    value={courseForm.duration}
                    onChange={(e) => setCourseForm((p) => ({ ...p, duration: e.target.value }))}
                    placeholder="e.g., 4 Years (8 Semesters)"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Course Full Title
                  </label>
                  <input
                    type="text"
                    required
                    value={courseForm.title}
                    onChange={(e) => setCourseForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g., B.Sc Genetics & Genomics"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Short Name
                  </label>
                  <input
                    type="text"
                    value={courseForm.shortName}
                    onChange={(e) => setCourseForm((p) => ({ ...p, shortName: e.target.value }))}
                    placeholder="e.g., B.Sc Genetics"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  Subtitle / Summary Line
                </label>
                <input
                  type="text"
                  value={courseForm.subtitle}
                  onChange={(e) => setCourseForm((p) => ({ ...p, subtitle: e.target.value }))}
                  placeholder="Concise career & focus description"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              {/* Image Upload */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
                <label className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <ImagePlus className="w-4 h-4 text-blue-700 dark:text-sky-400" />
                  <span>Course Banner Image (Upload PNG/JPG/WEBP or paste HTTPS URL)</span>
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageFileUpload}
                    className="text-xs text-slate-600 dark:text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-700 file:text-white file:font-semibold"
                  />
                  {uploadingImage && <span className="text-xs text-blue-600">Uploading...</span>}
                </div>
                <input
                  type="text"
                  value={courseForm.bannerImage}
                  onChange={(e) => setCourseForm((p) => ({ ...p, bannerImage: e.target.value }))}
                  placeholder="/uploads/... or https://..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  Course Introduction
                </label>
                <textarea
                  rows={3}
                  required
                  value={courseForm.description}
                  onChange={(e) => setCourseForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  Eligibility Requirements
                </label>
                <textarea
                  rows={2}
                  required
                  value={courseForm.eligibility}
                  onChange={(e) => setCourseForm((p) => ({ ...p, eligibility: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Required Subjects (comma separated)
                  </label>
                  <input
                    type="text"
                    value={courseForm.requiredSubjects}
                    onChange={(e) => setCourseForm((p) => ({ ...p, requiredSubjects: e.target.value }))}
                    placeholder="Biology, Physics, Chemistry"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Entrance Exams (comma separated)
                  </label>
                  <input
                    type="text"
                    value={courseForm.entranceExams}
                    onChange={(e) => setCourseForm((p) => ({ ...p, entranceExams: e.target.value }))}
                    placeholder="CUET-UG, State CET"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Career Opportunities (comma separated)
                  </label>
                  <input
                    type="text"
                    value={courseForm.careerOpportunities}
                    onChange={(e) => setCourseForm((p) => ({ ...p, careerOpportunities: e.target.value }))}
                    placeholder="Clinical Analyst, Researcher"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    Higher Education Options (comma separated)
                  </label>
                  <input
                    type="text"
                    value={courseForm.higherEducationOptions}
                    onChange={(e) =>
                      setCourseForm((p) => ({ ...p, higherEducationOptions: e.target.value }))
                    }
                    placeholder="M.Sc, MBA, Ph.D."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Educational YouTube Video */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
                <label className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Video className="w-4 h-4 text-blue-700 dark:text-sky-400" />
                  <span>Add Educational YouTube Video</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={courseForm.videoTitle}
                    onChange={(e) => setCourseForm((p) => ({ ...p, videoTitle: e.target.value }))}
                    placeholder="Video Title"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                  />
                  <input
                    type="text"
                    value={courseForm.videoUrl}
                    onChange={(e) => setCourseForm((p) => ({ ...p, videoUrl: e.target.value }))}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCourseModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCourse}
                  className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-semibold cursor-pointer"
                >
                  {savingCourse ? 'Saving...' : courseForm.id ? 'Save Changes' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
