import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, ShieldCheck, Target } from 'lucide-react';
import { SmartImage } from '../components/SmartImage.tsx';

export function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-sm font-semibold text-blue-700 dark:text-sky-400">
            About FUTURE WAY
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Your Education. Your Career. Your Future.
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            FUTURE WAY was built to solve one of the biggest challenges facing Indian students and parents right after Class 12 or Polytechnic Diploma: navigating hundreds of degree pathways without guesswork, misinformation, or missed eligibility rules.
          </p>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Whether you studied BiPC, MPC, Polytechnic, HEC, MEC, or CEC, our platform maps out verified degrees, professional certifications, entrance exams, lateral entry nuances, and realistic career trajectories.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors"
            >
              <span>Register &amp; Find Your Stream</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <SmartImage
              src="/src/assets/images/hero_campus_students_1796920185396.jpg"
              alt="Students walking across an Indian university campus"
              fallbackTitle="FUTURE WAY Academic Guidance"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <ShieldCheck className="w-6 h-6 text-blue-700 dark:text-sky-400" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Regulatory Accuracy
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Eligibility criteria are framed around official Indian statutory bodies—NMC, DCI, PCI, INC, AICTE, COA, BCI, ICAI, ICMAI, ICSI, ICAR, and DG Shipping—while explicitly advising students to verify annual admission notices.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <Target className="w-6 h-6 text-blue-700 dark:text-sky-400" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Subject-Combination Clarity
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Not every degree is open to every subject combination. We clearly flag conditional pathways like BCA/Statistics for MEC, Agriculture for PCM, and state-dependent lateral entry rules for Polytechnic holders.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <BookOpenCheck className="w-6 h-6 text-blue-700 dark:text-sky-400" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Privacy First
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Student mobile numbers and registration details are strictly protected inside our server store and accessible only to authorized academic administrators—never displayed publicly.
          </p>
        </div>
      </section>
    </div>
  );
}
