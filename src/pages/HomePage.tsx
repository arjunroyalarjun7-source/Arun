import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  Compass,
  GraduationCap,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import type { CategoryMeta } from '../../shared/types.ts';
import { RegistrationSection } from '../components/RegistrationSection.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { apiRequest } from '../lib/api.ts';

type CategoryWithCount = CategoryMeta & { courseCount: number };

export function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);
    apiRequest<{ categories?: CategoryWithCount[] }>('/api/categories')
      .then((res) => {
        if (!active) return;
        if (!Array.isArray(res.categories)) {
          throw new Error('Academic streams payload was invalid.');
        }
        setCategories(res.categories);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Unable to load academic streams.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const scrollToRegistration = () => {
    const el = document.getElementById('register-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Sub-toolbar with tagline and theme toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100 dark:border-slate-800/80">
            <p className="text-sm font-medium text-blue-700 dark:text-sky-400">
              Your Education. Your Career. Your Future.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/explore"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-400 transition-colors"
              >
                Browse All 73+ Pathways
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light and dark theme"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <h1
                className="font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Discover Your Future After Intermediate
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
                Choose your course and explore the right higher education opportunities for your career. Built for BiPC, MPC, Polytechnic, HEC, MEC, and CEC students across India.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToRegistration}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-display font-semibold text-base transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Your Future</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-sky-400 font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <SmartImage
                  src="/src/assets/images/hero_campus_students_1796920185396.jpg"
                  alt="Indian college students collaborating on campus outside a modern university library"
                  fallbackTitle="FUTURE WAY University Guidance"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs font-medium text-sky-300 mb-1">
                    Verified Academic Pathways
                  </p>
                  <p className="font-display text-lg font-bold leading-snug">
                    Degree courses, entrance exams, top Indian colleges, and career roadmaps tailored to your stream.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-column summary strip below hero */}
          <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <span className="font-mono-tabular text-2xl font-bold text-blue-700 dark:text-sky-400 block">
                06
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Intermediate &amp; Diploma Streams
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                BiPC · MPC · Polytechnic · HEC · MEC · CEC
              </span>
            </div>
            <div>
              <span className="font-mono-tabular text-2xl font-bold text-blue-700 dark:text-sky-400 block">
                73+
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Detailed Higher Ed Guides
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Degrees, Lateral Entry, Professional Tracks
              </span>
            </div>
            <div>
              <span className="font-mono-tabular text-2xl font-bold text-blue-700 dark:text-sky-400 block">
                100%
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Subject-Checked Eligibility
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Aligned with NMC, AICTE, COA, BCI &amp; ICAI
              </span>
            </div>
            <div>
              <span className="font-mono-tabular text-2xl font-bold text-blue-700 dark:text-sky-400 block">
                4-Stage
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Interactive Slide Decks &amp; Videos
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Presentations, Colleges &amp; Entrance Roadmaps
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Student Registration Form */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="h-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
        </div>
      ) : loadError ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="p-8 text-center bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-2xl space-y-3">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Unable to Load Academic Streams
            </p>
            <p className="text-sm text-red-600 dark:text-red-400">{loadError}</p>
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        </div>
      ) : (
        <RegistrationSection categories={categories} />
      )}

      {/* Six Course Category Preview Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-sky-400 mb-1">
              Stream-Specific Guidance Dashboards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Explore All Six Academic Categories
            </h2>
          </div>
          <Link
            to="/explore"
            className="text-sm font-semibold text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1.5"
          >
            <span>Compare all courses</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/dashboard/${cat.id.toLowerCase()}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:border-blue-500 dark:hover:border-sky-400 transition-all duration-200 flex flex-col"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                <SmartImage
                  src={cat.coverImage}
                  alt={`${cat.code} — ${cat.fullName}`}
                  fallbackTitle={cat.code}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-xs text-sky-300 font-medium block">
                    {cat.fullName}
                  </span>
                  <h3 className="font-display text-xl font-bold">{cat.code} Guidance</h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {cat.description}
                </p>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
                    {cat.courseCount} Higher Ed Options
                  </span>
                  <span className="font-semibold text-blue-700 dark:text-sky-400 inline-flex items-center gap-1">
                    Open Dashboard
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Future Way & How It Works */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-16 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Why Choose Future Way */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-semibold text-blue-700 dark:text-sky-400 mb-1">
                  Why Choose FUTURE WAY
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Clarity Over Confusion After Class 12 &amp; Diploma
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                  <ShieldCheck className="w-6 h-6 text-blue-700 dark:text-sky-400 mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    01. Subject-Verified Eligibility
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Every pathway clearly distinguishes which subject combinations qualify—preventing costly assumptions around Maths, Biology, or lateral entry rules.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                  <Compass className="w-6 h-6 text-blue-700 dark:text-sky-400 mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    02. Entrance &amp; Admission Maps
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Clear breakdowns of NEET-UG, JEE, ECET, CLAT, CUET-UG, ICAI CA, and state counseling stages alongside top Indian colleges.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                  <BookOpenCheck className="w-6 h-6 text-blue-700 dark:text-sky-400 mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    03. Slide Decks &amp; Video Briefs
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Each degree page includes an interactive 4-slide career presentation and curated external educational YouTube briefings.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                  <GraduationCap className="w-6 h-6 text-blue-700 dark:text-sky-400 mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    04. Private Student Workspace
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Bookmark favourite courses, track recently viewed degrees, and keep your phone number completely protected from public view.
                  </p>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
              <div>
                <p className="text-sm font-semibold text-blue-700 dark:text-sky-400 mb-1">
                  How It Works
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Three Steps to Your Career Roadmap
                </h2>

                <ol className="space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="font-mono-tabular text-sm font-bold text-white bg-blue-700 w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                      01
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Register Name, Mobile &amp; Course
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Choose BiPC, MPC, Polytechnic, HEC, MEC, or CEC above to create your student guidance session.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="font-mono-tabular text-sm font-bold text-white bg-blue-700 w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                      02
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Explore Your Stream Dashboard
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Review recommended degrees, lateral entry options, and professional tracks built specifically for your stream.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="font-mono-tabular text-sm font-bold text-white bg-blue-700 w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                      03
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Save &amp; Prepare for Admissions
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Shortlist top courses, inspect entrance exams and colleges, and verify official notifications before applying.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={scrollToRegistration}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Start Student Registration</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
