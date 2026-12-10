import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { COURSE_CATEGORIES, type Course, type CourseCategory } from '../../shared/types.ts';
import { CourseCard } from '../components/CourseCard.tsx';
import { apiRequest } from '../lib/api.ts';

export function ExploreCoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | CourseCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    if (selectedCategory !== 'ALL') params.set('category', selectedCategory);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());

    setLoading(true);
    setError(null);
    apiRequest<{ courses?: Course[] }>(`/api/courses?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        if (!Array.isArray(res.courses)) {
          throw new Error('Course catalog payload was invalid.');
        }
        setCourses(res.courses);
      })
      .catch((err) => {
        if (!active) return;
        setCourses([]);
        setError(err instanceof Error ? err.message : 'Unable to load courses right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategory, searchQuery, reloadKey]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <p className="text-sm font-semibold text-blue-700 dark:text-sky-400">
          Complete Higher Education Directory
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Explore All Courses &amp; Career Pathways
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Filter across all six Intermediate and Polytechnic streams or search by degree name, entrance exam (NEET, JEE, ECET, CLAT, CUET, ICAI), or target career.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div
          role="tablist"
          aria-label="Filter courses by academic stream"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'ALL'}
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Streams
          </button>
          {COURSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat === 'POLYTECHNIC' ? 'Polytechnic' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-96">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search B.Tech, MBBS, CLAT, CA, ECET..."
            aria-label="Search all courses"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Results Count */}
      {!error && (
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono-tabular">
          Showing {courses.length} verified higher education pathways
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : error ? (
        <div className="p-10 text-center bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-xl space-y-3">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Unable to Load Course Catalog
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
      ) : courses.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white mb-1">
            No matching courses found
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Try switching to All Streams or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
