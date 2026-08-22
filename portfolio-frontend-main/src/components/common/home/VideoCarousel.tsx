'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react';
import { getYouTubeEmbedUrl } from '@/lib/youtube';

type Video = {
  title: string;
  youtubeUrl: string;
};

export default function VideoCarousel({ videos }: { videos: Video[] }) {
  const [index, setIndex] = useState(0);

  if (videos.length === 0) return null;

  const current = videos[index];
  const embedUrl = getYouTubeEmbedUrl(current.youtubeUrl);

  const next = () => setIndex(prev => (prev + 1) % videos.length);
  const prev = () => setIndex(p => (p - 1 + videos.length) % videos.length);

  return (
    <div className="mt-8">
      <div className="relative rounded-2xl overflow-hidden shadow-lg border border-purple-500/10 dark:border-purple-400/10 bg-black aspect-video">
        {embedUrl ? (
          <iframe
            key={embedUrl}
            src={embedUrl}
            title={current.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-400">
            <PlayCircle size={40} />
            <span className="text-sm">Invalid video link</span>
          </div>
        )}

        {videos.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous video"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next video"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between mt-3">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {current.title}
        </p>
        {videos.length > 1 && (
          <div className="flex gap-2">
            {videos.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to video ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  i === index
                    ? 'w-6 h-1.5 bg-orange-500'
                    : 'w-1.5 h-1.5 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
