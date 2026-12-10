import { COURSE_CATEGORIES, type CategoryMeta, type Course, type CourseCategory } from '../../shared/types.ts';
import { apiRequest } from './api.ts';

export type CategoryWithCount = CategoryMeta & { courseCount: number };

function filterCourses(courses: Course[], category?: string, queryText?: string): Course[] {
  let list = courses;
  if (category && category !== 'ALL') {
    const upper = category.toUpperCase() as CourseCategory;
    if ((COURSE_CATEGORIES as readonly string[]).includes(upper)) {
      list = list.filter((c) => c.category === upper);
    }
  }
  if (queryText && queryText.trim().length > 0) {
    const q = queryText.trim().toLowerCase();
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.entranceExams.some((e) => e.toLowerCase().includes(q)) ||
        c.careerOpportunities.some((car) => car.toLowerCase().includes(q)) ||
        c.requiredSubjects.some((s) => s.toLowerCase().includes(q)),
    );
  }
  return list;
}

export async function fetchCategoriesWithFallback(): Promise<CategoryWithCount[]> {
  try {
    const res = await apiRequest<{ categories?: CategoryWithCount[] }>('/api/categories');
    if (Array.isArray(res.categories) && res.categories.length > 0) {
      return res.categories;
    }
  } catch {
    // Fall back to bundled read-only curriculum catalog when backend API is unavailable
  }

  const [{ CATEGORY_META }, { SEED_COURSES }] = await Promise.all([
    import('../../server/data/categories.ts'),
    import('../../server/seedCourses.ts'),
  ]);

  return COURSE_CATEGORIES.map((catId) => ({
    ...CATEGORY_META[catId],
    courseCount: SEED_COURSES.filter((c) => c.category === catId).length,
  }));
}

export async function fetchCoursesWithFallback(
  category?: string,
  queryText?: string,
): Promise<Course[]> {
  const params = new URLSearchParams();
  if (category && category !== 'ALL') params.set('category', category);
  if (queryText && queryText.trim().length > 0) params.set('q', queryText.trim());
  const qs = params.toString();

  try {
    const res = await apiRequest<{ courses?: Course[] }>(
      qs ? `/api/courses?${qs}` : '/api/courses',
    );
    if (Array.isArray(res.courses)) {
      return res.courses;
    }
  } catch {
    // Fall back to bundled read-only curriculum catalog when backend API is unavailable
  }

  const { SEED_COURSES } = await import('../../server/seedCourses.ts');
  return filterCourses(SEED_COURSES, category, queryText);
}

export async function fetchCourseBySlugWithFallback(
  slug: string,
): Promise<{ course: Course; relatedCourses: Course[] }> {
  try {
    const res = await apiRequest<{ course?: Course; relatedCourses?: Course[] }>(
      `/api/courses/${encodeURIComponent(slug)}`,
    );
    if (res.course) {
      return {
        course: res.course,
        relatedCourses: Array.isArray(res.relatedCourses) ? res.relatedCourses : [],
      };
    }
  } catch {
    // Fall back to bundled read-only curriculum catalog when backend API is unavailable
  }

  const { SEED_COURSES } = await import('../../server/seedCourses.ts');
  const course = SEED_COURSES.find((c) => c.slug === slug || c.id === slug);
  if (!course) {
    throw new Error('Course not found.');
  }
  const related = course.relatedCourseSlugs
    .map((relSlug) => SEED_COURSES.find((c) => c.slug === relSlug))
    .filter((c): c is Course => Boolean(c));
  const relatedCourses =
    related.length > 0
      ? related
      : SEED_COURSES.filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3);

  return { course, relatedCourses };
}
