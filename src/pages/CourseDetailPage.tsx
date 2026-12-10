import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  IndianRupee,
  ListChecks,
} from 'lucide-react';
import type { Course } from '../../shared/types.ts';
import { CourseCard } from '../components/CourseCard.tsx';
import { PresentationDeck } from '../components/PresentationDeck.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { VideoSection } from '../components/VideoSection.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { apiRequest } from '../lib/api.ts';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { student, toggleSavedCourse, recordRecentCourse } = useAuth();

  const [course, setCourse] = useState<Course | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setError(null);
    apiRequest<{ course: Course; relatedCourses: Course[] }>(`/api/courses/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!active) return;
        setCourse(res.course);
        setRelatedCourses(res.relatedCourses);
        if (student) {
          recordRecentCourse(res.course.id);
        }
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load course details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, student?.id, recordRecentCourse]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="h-10 w-48 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Course Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {error || 'The requested course could not be found.'}
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore Courses</span>
        </Link>
      </div>
    );
  }

  const isSaved = Boolean(student?.savedCourseIds.includes(course.id));
  const dashboardPath = `/dashboard/${course.category.toLowerCase()}`;

  const handleSaveToggle = async () => {
    if (!student) {
      navigate('/login');
      return;
    }
    await toggleSavedCourse(course.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to={dashboardPath}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-sky-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Dashboard</span>
        </Link>

        <button
          type="button"
          onClick={handleSaveToggle}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            isSaved
              ? 'bg-blue-700 text-white hover:bg-blue-800'
              : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-600'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          <span>{isSaved ? 'Saved in Dashboard' : student ? 'Save Course' : 'Sign In to Save'}</span>
        </button>
      </div>

      {/* Large Course Banner Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="relative h-64 sm:h-80 lg:h-96 bg-slate-900">
          <SmartImage
            src={course.bannerImage}
            alt={`${course.title} banner`}
            fallbackTitle={course.shortName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-sky-300 font-medium mb-2">
              <span>{course.category === 'POLYTECHNIC' ? 'Polytechnic Pathway' : `${course.category} Stream`}</span>
              <span aria-hidden="true">·</span>
              <span>{course.duration}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight mb-2">
              {course.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
              {course.subtitle}
            </p>
          </div>
        </div>

        {/* Unboxed 4-metric Fact Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
          <div className="p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
              <Clock className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              Course Duration
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {course.duration}
            </span>
          </div>
          <div className="p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
              <BookOpen className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              Required Subjects
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {course.requiredSubjects.join(', ')}
            </span>
          </div>
          <div className="p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
              <ListChecks className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              Key Entrance Exams
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {course.entranceExams.slice(0, 2).join(' · ')}
            </span>
          </div>
          <div className="p-5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
              <IndianRupee className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              Indicative Entry Salary
            </span>
            <span className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-white">
              {course.salaryInfo.entryLevel}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Course Description */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Course Introduction
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {course.description}
            </p>
          </section>

          {/* Eligibility & Verification Advisory */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Eligibility &amp; Required Subjects
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {course.eligibility}
            </p>

            <div className="pt-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Mandatory / Recommended Subjects
              </h3>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                {course.requiredSubjects.map((subj, idx) => (
                  <span key={subj} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <span className="text-slate-400" aria-hidden="true">/</span>}
                    <span>{subj}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                <strong>Official Notification Check:</strong> {course.eligibilityVerificationNote}
              </p>
            </div>
          </section>

          {/* Admission Procedure */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Admission Procedure &amp; Entrance Examinations
            </h2>
            <div className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                Accepted Entrance Tests / Merit Portals
              </span>
              <p className="text-sm font-medium text-blue-700 dark:text-sky-400">
                {course.entranceExams.join('  ·  ')}
              </p>
            </div>
            <ol className="space-y-3 pt-1">
              {course.admissionProcess.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  <span className="font-mono-tabular text-xs font-bold text-white bg-blue-700 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Top Colleges in India */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              <span>Top Colleges &amp; Institutions in India</span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4 font-semibold">Institution</th>
                    <th className="py-2.5 pr-4 font-semibold">Location</th>
                    <th className="py-2.5 font-semibold">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {course.topColleges.map((col) => (
                    <tr key={col.name}>
                      <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                        {col.name}
                      </td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                        {col.location}
                      </td>
                      <td className="py-3 text-xs font-medium text-blue-700 dark:text-sky-400 whitespace-nowrap">
                        {col.type}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Sidebar: Careers, Salary, Higher Study */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              <span>Career Opportunities</span>
            </h2>
            <ul className="space-y-2.5">
              {course.careerOpportunities.map((career) => (
                <li key={career} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{career}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              <span>Average Salary Range</span>
            </h2>
            <div className="space-y-2 text-sm">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">Entry-Level</span>
                <span className="font-mono-tabular font-bold text-slate-900 dark:text-white">
                  {course.salaryInfo.entryLevel}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">Mid-Career Growth</span>
                <span className="font-mono-tabular font-bold text-slate-900 dark:text-white">
                  {course.salaryInfo.midCareer}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Disclaimer: {course.salaryInfo.disclaimer}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              <span>Future Study Options</span>
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {course.higherEducationOptions.map((opt) => (
                <li key={opt} className="pb-2 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                  {opt}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Interactive PowerPoint-style Presentation Deck */}
      <PresentationDeck slides={course.presentationSlides} courseTitle={course.shortName} />

      {/* Educational Videos */}
      <VideoSection
        videos={course.videoResources}
        heading={`Video Guidance for ${course.shortName}`}
      />

      {/* Campus & Learning Visual Gallery */}
      {course.galleryImages.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Campus &amp; Learning Environment Gallery
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {course.galleryImages.map((imgUrl, idx) => (
              <div
                key={`${imgUrl}-${idx}`}
                className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800"
              >
                <SmartImage
                  src={imgUrl}
                  alt={`${course.shortName} learning environment ${idx + 1}`}
                  fallbackTitle={course.shortName}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <section className="space-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Related Higher Education Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedCourses.map((rel) => (
              <CourseCard key={rel.id} course={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
