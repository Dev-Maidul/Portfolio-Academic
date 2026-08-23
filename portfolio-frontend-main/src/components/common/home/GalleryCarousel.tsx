'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

type GalleryItem = {
  url: string;
  caption: string;
};

export default function GalleryCarousel({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  const current = items[index];

  const next = () => setIndex(prev => (prev + 1) % items.length);
  const prev = () => setIndex(p => (p - 1 + items.length) % items.length);

  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden shadow-lg border border-purple-500/10 dark:border-purple-400/10 bg-gray-100 dark:bg-gray-900 aspect-[16/10]">
        {current.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={current.url}
            src={current.url}
            alt={current.caption || 'Gallery photo'}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-400">
            <ImageOff size={40} />
            <span className="text-sm">Image unavailable</span>
          </div>
        )}

        {items.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between mt-3 gap-3">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {current.caption}
        </p>
        {items.length > 1 && (
          <div className="flex gap-2 flex-shrink-0">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to photo ${i + 1}`}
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
