'use client';

import { motion } from 'framer-motion';
import { Images, Upload } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import SectionHeading from '@/components/common/SectionHeading';
import Card from '@/components/common/Card';
import GalleryCarousel from '@/components/common/home/GalleryCarousel';

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Gallery() {
  const profile = useProfile();
  const hasPhotos = profile.gallery.length > 0;

  return (
    <section id="gallery" className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Moments"
          title="Gallery"
          subtitle="Awards, events, and moments along the way"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <Card accent="orange">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                <Images size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Photo Gallery
              </h3>
            </div>

            {hasPhotos ? (
              <GalleryCarousel items={profile.gallery} />
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center border-2 border-dashed border-orange-500/20 dark:border-orange-400/20 rounded-xl">
                <Upload size={28} className="text-orange-400" />
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                  Photo gallery coming soon.
                </p>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
