import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  Cog,
  Landmark,
  LineChart,
  Microscope,
  Phone,
  User,
} from 'lucide-react';
import type { CategoryMeta, CourseCategory } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { SmartImage } from './SmartImage.tsx';

interface RegistrationSectionProps {
  categories: (CategoryMeta & { courseCount: number })[];
  preselectedCategory?: CourseCategory | null;
}

const CATEGORY_ICONS: Record<CourseCategory, typeof Microscope> = {
  BIPC: Microscope,
  MPC: Calculator,
  POLYTECHNIC: Cog,
  HEC: Landmark,
  MEC: LineChart,
  CEC: BookOpen,
};

export function RegistrationSection({
  categories,
  preselectedCategory = null,
}: RegistrationSectionProps) {
  const navigate = useNavigate();
  const { registerStudent } = useAuth();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | null>(
    preselectedCategory,
  );
  const [errors, setErrors] = useState<{
    fullName?: string;
    mobile?: string;
    courseCategory?: string;
    submit?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  const validateIndianMobile = (raw: string): boolean => {
    const cleaned = raw.replace(/[\s\-()]/g, '');
    let digits = cleaned;
    if (digits.startsWith('+91')) digits = digits.slice(3);
    else if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
    else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter the student full name (at least 2 characters).';
    } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmedName)) {
      nextErrors.fullName = 'Name should contain only letters, spaces, periods, or hyphens.';
    }

    if (!validateIndianMobile(mobile)) {
      nextErrors.mobile =
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }

    if (!selectedCategory) {
      nextErrors.courseCategory = 'Please select your Intermediate or Polytechnic course below.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const student = await registerStudent(trimmedName, mobile, selectedCategory!);
      navigate(`/dashboard/${student.courseCategory.toLowerCase()}`);
    } catch (err) {
      setErrors({
        submit: err instanceof Error ? err.message : 'Registration failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="register-form"
      aria-labelledby="registration-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10">
        <div className="max-w-3xl mb-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-sky-400 mb-2">
            Step-by-Step Student Guidance Registration
          </p>
          <h2
            id="registration-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2"
          >
            Start Your Personalized Course Guidance
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Enter your details and choose your Intermediate or Polytechnic stream to unlock tailored higher education degrees, entrance exams, and career pathways.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Row 1: Name & Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="student-full-name"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                1. Student Full Name
              </label>
              <div className="relative">
                <User
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="student-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  placeholder="e.g., Ananya Reddy"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="student-mobile"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                2. Parent or Student Mobile Number
              </label>
              <div className="relative">
                <Phone
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="student-mobile"
                  type="tel"
                  required
                  inputMode="numeric"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (errors.mobile) setErrors((p) => ({ ...p, mobile: undefined }));
                  }}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>
              {errors.mobile ? (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.mobile}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Indian mobile format (+91 or 10 digits). Your mobile number is kept private and never displayed publicly.
                </p>
              )}
            </div>
          </div>

          {/* Row 2: 6 Selectable Course Cards */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                3. Select Your Course (Intermediate or Polytechnic)
              </span>
              {selectedCategory && (
                <span className="text-xs font-semibold text-blue-700 dark:text-sky-400">
                  Selected: {selectedCategory === 'POLYTECHNIC' ? 'Polytechnic' : selectedCategory}
                </span>
              )}
            </div>

            <div
              role="radiogroup"
              aria-label="Select Your Course"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      if (errors.courseCategory) {
                        setErrors((p) => ({ ...p, courseCategory: undefined }));
                      }
                    }}
                    className={`group text-left rounded-xl border overflow-hidden transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isSelected
                        ? 'border-blue-700 dark:border-sky-400 bg-blue-50/70 dark:bg-blue-950/40 ring-2 ring-blue-600/20'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-blue-400 dark:hover:border-sky-500'
                    }`}
                  >
                    <div className="relative h-28 overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <SmartImage
                        src={cat.coverImage}
                        alt={`${cat.name} — ${cat.fullName}`}
                        fallbackTitle={cat.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-950/60 text-white'
                          }`}
                        >
                          {isSelected ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Icon className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 left-3.5 right-3.5">
                        <span className="font-display text-lg font-bold text-white block leading-tight">
                          {cat.code}
                        </span>
                        <span className="text-xs text-sky-200 block truncate">
                          {cat.fullName}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5">
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-2">
                        {cat.tagline}
                      </p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="truncate">{cat.subjects}</span>
                        <span className="font-mono-tabular font-semibold text-blue-700 dark:text-sky-400 shrink-0 ml-2">
                          {cat.courseCount} Paths
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {errors.courseCategory && (
              <p className="mt-2 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.courseCategory}
              </p>
            )}
          </div>

          {errors.submit && (
            <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-sm text-red-700 dark:text-red-300">
              {errors.submit}
            </div>
          )}

          {/* Submit Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Instant redirect to your stream’s dedicated guidance dashboard upon submission.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-display font-semibold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{submitting ? 'Setting Up Your Dashboard...' : 'Continue to Guidance Dashboard'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
