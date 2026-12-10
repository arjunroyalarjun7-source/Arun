import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { Course } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { SmartImage } from './SmartImage.tsx';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { student, toggleSavedCourse } = useAuth();
  const navigate = useNavigate();
  const isSaved = Boolean(student?.savedCourseIds.includes(course.id));

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!student) {
      navigate('/login');
      return;
    }
    await toggleSavedCourse(course.id);
  };

  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-sky-500">
      <Link to={`/course/${course.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SmartImage
          src={course.bannerImage}
          alt={`${course.title} campus and academic preview`}
          fallbackTitle={course.shortName}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
          <span className="text-xs font-semibold text-sky-200 tracking-wide">
            {course.category === 'POLYTECHNIC' ? 'Polytechnic' : course.category}
          </span>
          <button
            type="button"
            onClick={handleBookmark}
            aria-label={isSaved ? `Remove ${course.shortName} from saved courses` : `Save ${course.shortName} to favourites`}
            title={student ? (isSaved ? 'Saved' : 'Save course') : 'Sign in to save courses'}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              isSaved
                ? 'bg-blue-600 text-white'
                : 'bg-slate-950/65 text-white hover:bg-blue-700'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </Link>

      <div className="flex-1 p-5 flex flex-col">
        {/* Unboxed metadata row with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-2">
          <span className="font-medium text-blue-700 dark:text-sky-400">{course.duration.split('(')[0].trim()}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[200px]">{course.entranceExams[0] || 'Merit Admission'}</span>
        </div>

        <Link to={`/course/${course.slug}`} className="block">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors leading-snug mb-2">
            {course.title}
          </h3>
        </Link>

        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4">
          {course.subtitle}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
            {course.careerOpportunities[0]}
          </span>
          <Link
            to={`/course/${course.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-sky-400 hover:text-blue-800 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
