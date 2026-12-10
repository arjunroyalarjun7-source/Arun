import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  Briefcase,
  Clock,
  GraduationCap,
  LogOut,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  COURSE_CATEGORIES,
  type CategoryMeta,
  type Course,
  type CourseCategory,
} from '../../shared/types.ts';
import { CourseCard } from '../components/CourseCard.tsx';
import { PresentationDeck } from '../components/PresentationDeck.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { VideoSection } from '../components/VideoSection.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { apiRequest } from '../lib/api.ts';

type CategoryWithCount = CategoryMeta & { courseCount: number };

export function CategoryDashboardPage() {
  const { category: paramCategory } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const { student, logoutStudent } = useAuth();

  const resolvedCategory: CourseCategory = useMemo(() => {
    const upper = paramCategory?.toUpperCase() as CourseCategory | undefined;
    if (upper && COURSE_CATEGORIES.includes(upper)) return upper;
    if (student?.courseCategory) return student.courseCategory;
    return 'BIPC';
  }, [paramCategory, student]);

  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([
      apiRequest<{ categories?: CategoryWithCount[] }>('/api/categories'),
      apiRequest<{ courses?: Course[] }>('/api/courses'),
    ])
      .then(([catRes, allRes]) => {
        if (!active) return;
        if (!Array.isArray(catRes.categories) || !Array.isArray(allRes.courses)) {
          throw new Error('Course catalog payload was invalid.');
        }
        setCategories(catRes.categories);
        setAllCourses(allRes.courses);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load dashboard courses.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    setCourses(allCourses.filter((c) => c.category === resolvedCategory));
  }, [allCourses, resolvedCategory]);

  const currentMeta = useMemo(
    () => categories.find((c) => c.id === resolvedCategory) ?? null,
    [categories, resolvedCategory],
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.entranceExams.some((e) => e.toLowerCase().includes(q)) ||
        c.careerOpportunities.some((car) => car.toLowerCase().includes(q)),
    );
  }, [courses, searchQuery]);

  const savedCourses = useMemo(() => {
    if (!student || student.savedCourseIds.length === 0) return [];
    return student.savedCourseIds
      .map((id) => allCourses.find((c) => c.id === id))
      .filter((c): c is Course => Boolean(c));
  }, [student, allCourses]);

  const recentCourses = useMemo(() => {
    if (!student || student.recentCourseIds.length === 0) return [];
    return student.recentCourseIds
      .map((id) => allCourses.find((c) => c.id === id))
      .filter((c): c is Course => Boolean(c));
  }, [student, allCourses]);

  const aggregatedCareers = useMemo(() => {
    const set = new Set<string>();
    courses.forEach((c) => c.careerOpportunities.slice(0, 2).forEach((role) => set.add(role)));
    return Array.from(set).slice(0, 12);
  }, [courses]);

  const categoryVideos = useMemo(() => {
    const firstWithVideos = courses.find((c) => c.videoResources.length > 0);
    return firstWithVideos ? firstWithVideos.videoResources : [];
  }, [courses]);

  const categorySlides = useMemo(() => {
    if (!currentMeta) return [];
    return [
      {
        slideNumber: 1,
        title: `${currentMeta.code} Stream Overview`,
        subtitle: currentMeta.fullName,
        bulletPoints: [
          currentMeta.description,
          `Core subjects: ${currentMeta.subjects}`,
          `Explore ${courses.length} structured higher education courses in this dashboard.`,
        ],
        keyMetricLabel: 'Total Options',
        keyMetricValue: `${courses.length} Courses`,
      },
      {
        slideNumber: 2,
        title: 'Primary Career Pathways',
        subtitle: 'High-impact domains unlocked by this stream',
        bulletPoints: currentMeta.keyPathways,
        keyMetricLabel: 'Stream',
        keyMetricValue: currentMeta.code,
      },
      {
        slideNumber: 3,
        title: 'Eligibility & Admission Advisory',
        subtitle: 'Verify official university and council rules',
        bulletPoints: [
          currentMeta.regulatoryAdvisory,
          'Always verify subject prerequisites (such as Maths or Biology) before submitting entrance forms.',
        ],
        keyMetricLabel: 'Compliance',
        keyMetricValue: 'Official Notifications',
      },
    ];
  }, [currentMeta, courses.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Category Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div
          role="tablist"
          aria-label="Course Guidance Categories"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
        >
          {COURSE_CATEGORIES.map((cat) => {
            const active = cat === resolvedCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => navigate(`/dashboard/${cat.toLowerCase()}`)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat === 'POLYTECHNIC' ? 'Polytechnic' : cat}
              </button>
            );
          })}
        </div>

        {student ? (
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-600 dark:text-slate-300">
              Signed in as <strong className="text-slate-900 dark:text-white">{student.fullName}</strong>{' '}
              <span className="font-mono-tabular text-xs text-blue-700 dark:text-sky-400">
                ({student.studentCode})
              </span>
            </span>
            <button
              type="button"
              onClick={logoutStudent}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-red-400 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <Link
            to="/#register-form"
            className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-sky-400 hover:underline"
          >
            Register to save courses &amp; track progress &rarr;
          </Link>
        )}
      </div>

      {/* Category Hero Header */}
      {currentMeta && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-700 dark:text-sky-400 mb-2">
              <span>{currentMeta.code} Guidance Dashboard</span>
              <span aria-hidden="true">·</span>
              <span>{currentMeta.subjects}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              Higher Education After {currentMeta.code}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {currentMeta.description}
            </p>

            {/* Regulatory Advisory Callout (Clean hairline border, no border-l-4) */}
            <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                <strong className="font-semibold block mb-0.5">Eligibility &amp; Notification Verification</strong>
                {currentMeta.regulatoryAdvisory}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] bg-slate-100 dark:bg-slate-800">
            <SmartImage
              src={currentMeta.coverImage}
              alt={`${currentMeta.code} higher education guidance`}
              fallbackTitle={currentMeta.code}
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      )}

      {/* Student Workspace Shelves (Saved & Recently Viewed) */}
      {student && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-blue-700 dark:text-sky-400" aria-hidden="true" />
                <span>Saved Favourite Courses ({savedCourses.length})</span>
              </h2>
            </div>
            {savedCourses.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Click the bookmark icon on any course card to save it to your shortlist.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {savedCourses.slice(0, 5).map((course) => (
                  <li key={course.id} className="py-2.5 flex items-center justify-between gap-3">
                    <Link
                      to={`/course/${course.slug}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-sky-400 truncate"
                    >
                      {course.title}
                    </Link>
                    <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {course.category}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-700 dark:text-sky-400" aria-hidden="true" />
                <span>Recently Viewed Courses ({recentCourses.length})</span>
              </h2>
            </div>
            {recentCourses.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Open any degree or pathway below to inspect its curriculum, entrance exams, and colleges.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentCourses.slice(0, 5).map((course) => (
                  <li key={course.id} className="py-2.5 flex items-center justify-between gap-3">
                    <Link
                      to={`/course/${course.slug}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-sky-400 truncate"
                    >
                      {course.title}
                    </Link>
                    <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {course.duration.split('(')[0].trim()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Course Catalog & Search */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              <span>
                Recommended Courses for {currentMeta?.code ?? resolvedCategory} ({filteredCourses.length})
              </span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Select any course to view full eligibility, entrance exams, admission steps, top Indian colleges, and videos.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${currentMeta?.code ?? ''} courses or exams...`}
              aria-label="Search courses in this category"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="p-10 text-center bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-xl space-y-3">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              Unable to Load Stream Courses
            </p>
            <p className="text-sm text-red-600 dark:text-red-400 max-w-lg mx-auto">
              {error}
            </p>
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
            >
              Retry Loading Courses
            </button>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="p-10 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
            <p className="text-base font-semibold text-slate-900 dark:text-white mb-1">
              No matching courses found
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              Try clearing your search filter or exploring another stream tab above.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      {/* Career Opportunities Summary */}
      {aggregatedCareers.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Career Opportunities After {currentMeta?.code ?? resolvedCategory}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {aggregatedCareers.map((role, idx) => (
              <div
                key={role}
                className="px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200"
              >
                <span className="font-mono-tabular text-xs font-bold text-blue-700 dark:text-sky-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Presentation & Videos */}
      <PresentationDeck
        slides={categorySlides}
        courseTitle={`${currentMeta?.code ?? resolvedCategory} Stream`}
      />

      <VideoSection
        videos={categoryVideos}
        heading={`${currentMeta?.code ?? resolvedCategory} Career & Entrance Video Guides`}
      />

      {/* Guidance Resources Callout */}
      <section className="bg-blue-700 dark:bg-blue-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-sky-200 text-xs font-semibold">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Need Personalized Counseling Support?</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold">
            Questions about exam dates, subject combinations, or college selection?
          </h3>
          <p className="text-sm text-blue-100">
            Reach out to our academic guidance desk or compare pathways across other streams.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-xl bg-white text-blue-800 font-semibold text-sm hover:bg-blue-50 transition-colors"
          >
            Contact Guidance Desk
          </Link>
          <Link
            to="/explore"
            className="px-5 py-2.5 rounded-xl border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
          >
            Explore All Streams
          </Link>
        </div>
      </section>
    </div>
  );
}
