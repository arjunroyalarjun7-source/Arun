export type CourseCategory =
  | 'BIPC'
  | 'MPC'
  | 'POLYTECHNIC'
  | 'HEC'
  | 'MEC'
  | 'CEC';

export const COURSE_CATEGORIES: readonly CourseCategory[] = [
  'BIPC',
  'MPC',
  'POLYTECHNIC',
  'HEC',
  'MEC',
  'CEC',
] as const;

export interface CollegeInfo {
  name: string;
  location: string;
  type: 'Government' | 'Autonomous' | 'Private / Deemed' | 'National Institute';
}

export interface VideoResource {
  title: string;
  channel: string;
  youtubeId: string;
  durationLabel: string;
  topicNote: string;
}

export interface PresentationSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  bulletPoints: string[];
  keyMetricLabel: string;
  keyMetricValue: string;
}

export interface Course {
  id: string;
  slug: string;
  category: CourseCategory;
  title: string;
  shortName: string;
  subtitle: string;
  bannerImage: string;
  galleryImages: string[];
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
    disclaimer: string;
  };
  higherEducationOptions: string[];
  relatedCourseSlugs: string[];
  videoResources: VideoResource[];
  presentationSlides: PresentationSlide[];
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryMeta {
  id: CourseCategory;
  code: string;
  name: string;
  fullName: string;
  subjects: string;
  tagline: string;
  description: string;
  coverImage: string;
  accentColor: string;
  keyPathways: string[];
  regulatoryAdvisory: string;
}

export interface StudentProfile {
  id: string;
  studentCode: string;
  fullName: string;
  mobile: string;
  courseCategory: CourseCategory;
  savedCourseIds: string[];
  recentCourseIds: string[];
  createdAt: string;
  lastActiveAt: string;
}

export interface AdminStats {
  totalStudents: number;
  totalCourses: number;
  totalContacts: number;
  categoryBreakdown: Record<CourseCategory, number>;
  coursesByCategory: Record<CourseCategory, number>;
  recentRegistrations7Days: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  stream?: string;
  message: string;
  createdAt: string;
}
