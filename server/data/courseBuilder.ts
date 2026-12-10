import type {
  CollegeInfo,
  Course,
  CourseCategory,
  PresentationSlide,
  VideoResource,
} from '../../shared/types.ts';
import { CATEGORY_IMAGES } from './categories.ts';

export interface CourseSeedInput {
  id: string;
  slug: string;
  category: CourseCategory;
  title: string;
  shortName: string;
  subtitle: string;
  bannerImage?: string;
  galleryImages?: string[];
  description: string;
  eligibility: string;
  eligibilityVerificationNote: string;
  requiredSubjects: string[];
  duration: string;
  entranceExams: string[];
  admissionProcess: string[];
  topColleges: CollegeInfo[];
  careerOpportunities: string[];
  salaryInfo: {
    entryLevel: string;
    midCareer: string;
    disclaimer?: string;
  };
  higherEducationOptions: string[];
  relatedCourseSlugs: string[];
  videoResources: VideoResource[];
  featured?: boolean;
}

const DEFAULT_SALARY_DISCLAIMER =
  'Indicative range across India; actual compensation depends on college tier, specialization, geographic city, clinical/industry demand, and candidate performance.';

export function buildCourse(input: CourseSeedInput): Course {
  const now = '2026-12-01T09:00:00.000Z';
  const primaryBanner = input.bannerImage || CATEGORY_IMAGES[input.category];
  const gallery =
    input.galleryImages && input.galleryImages.length > 0
      ? input.galleryImages
      : [
          primaryBanner,
          '/src/assets/images/hero_campus_students_1796920185396.jpg',
        ];

  const presentationSlides: PresentationSlide[] = [
    {
      slideNumber: 1,
      title: `${input.shortName}: Academic Overview`,
      subtitle: input.subtitle,
      bulletPoints: [
        input.description,
        `Core subjects required: ${input.requiredSubjects.join(', ')}`,
        `Typical duration: ${input.duration}`,
      ],
      keyMetricLabel: 'Duration',
      keyMetricValue: input.duration,
    },
    {
      slideNumber: 2,
      title: 'Eligibility & Entrance Pathways',
      subtitle: 'Verified subject rules & admission notifications',
      bulletPoints: [
        input.eligibility,
        `Key entrance exams: ${input.entranceExams.join(', ')}`,
        input.eligibilityVerificationNote,
      ],
      keyMetricLabel: 'Primary Exams',
      keyMetricValue: input.entranceExams.slice(0, 2).join(' / '),
    },
    {
      slideNumber: 3,
      title: 'Step-by-Step Admission Procedure',
      subtitle: 'Application to seat allotment roadmap',
      bulletPoints: input.admissionProcess,
      keyMetricLabel: 'Admission Mode',
      keyMetricValue: input.admissionProcess.length + ' Key Stages',
    },
    {
      slideNumber: 4,
      title: 'Career Opportunities & Growth',
      subtitle: 'Roles, compensation & higher study avenues',
      bulletPoints: [
        `Target roles: ${input.careerOpportunities.slice(0, 4).join(', ')}`,
        `Indicative starting pay: ${input.salaryInfo.entryLevel}`,
        `Higher studies: ${input.higherEducationOptions.slice(0, 3).join(', ')}`,
      ],
      keyMetricLabel: 'Entry Compensation',
      keyMetricValue: input.salaryInfo.entryLevel,
    },
  ];

  return {
    id: input.id,
    slug: input.slug,
    category: input.category,
    title: input.title,
    shortName: input.shortName,
    subtitle: input.subtitle,
    bannerImage: primaryBanner,
    galleryImages: gallery,
    description: input.description,
    eligibility: input.eligibility,
    eligibilityVerificationNote: input.eligibilityVerificationNote,
    requiredSubjects: input.requiredSubjects,
    duration: input.duration,
    entranceExams: input.entranceExams,
    admissionProcess: input.admissionProcess,
    topColleges: input.topColleges,
    careerOpportunities: input.careerOpportunities,
    salaryInfo: {
      entryLevel: input.salaryInfo.entryLevel,
      midCareer: input.salaryInfo.midCareer,
      disclaimer: input.salaryInfo.disclaimer || DEFAULT_SALARY_DISCLAIMER,
    },
    higherEducationOptions: input.higherEducationOptions,
    relatedCourseSlugs: input.relatedCourseSlugs,
    videoResources: input.videoResources,
    presentationSlides,
    featured: Boolean(input.featured),
    createdAt: now,
    updatedAt: now,
  };
}
