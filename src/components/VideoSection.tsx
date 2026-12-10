import { ExternalLink, PlayCircle } from 'lucide-react';
import type { VideoResource } from '../../shared/types.ts';

interface VideoSectionProps {
  videos: VideoResource[];
  heading?: string;
}

export function VideoSection({ videos, heading = 'Educational Video Guidance' }: VideoSectionProps) {
  if (!videos || videos.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <PlayCircle className="w-5 h-5 text-blue-700 dark:text-sky-400" aria-hidden="true" />
          <span>{heading}</span>
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          External Content · Embedded from YouTube Educational Channels
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((video) => (
          <div
            key={video.youtubeId}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="aspect-video bg-slate-950 relative">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <span>{video.channel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{video.durationLabel}</span>
                </div>
                <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white leading-snug mb-1.5">
                  {video.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {video.topicNote}
                </p>
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline w-fit"
              >
                <span>Open External Video on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
