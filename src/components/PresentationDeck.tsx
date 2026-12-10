import { useState } from 'react';
import { ChevronLeft, ChevronRight, Presentation } from 'lucide-react';
import type { PresentationSlide } from '../../shared/types.ts';

interface PresentationDeckProps {
  slides: PresentationSlide[];
  courseTitle: string;
}

export function PresentationDeck({ slides, courseTitle }: PresentationDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!slides || slides.length === 0) return null;
  const current = slides[activeIndex] ?? slides[0];

  const goPrev = () => setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <section aria-label="Educational Presentation Deck" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900/80">
        <div className="flex items-center gap-2.5">
          <Presentation className="w-4 h-4 text-blue-700 dark:text-sky-400" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Interactive Career Presentation
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            · Slide {activeIndex + 1} / {slides.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous presentation slide"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next presentation slide"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Slide Canvas */}
      <div className="p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white min-h-[290px] flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <span className="text-xs font-medium text-sky-300 tracking-wide">
              FUTURE WAY Guidance Deck · {courseTitle}
            </span>
            <div className="text-right">
              <span className="block text-[11px] text-slate-400">{current.keyMetricLabel}</span>
              <span className="font-mono-tabular text-sm font-semibold text-sky-300">
                {current.keyMetricValue}
              </span>
            </div>
          </div>

          <h4 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
            {current.title}
          </h4>
          <p className="text-sm text-sky-200 mb-6">{current.subtitle}</p>

          <ul className="space-y-3">
            {current.bulletPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-100 leading-relaxed">
                <span className="font-mono-tabular text-xs font-bold text-sky-400 mt-1 shrink-0">
                  0{idx + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Slide Index Tabs */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.slideNumber}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                idx === activeIndex
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {s.slideNumber}. {s.title.split(':')[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
