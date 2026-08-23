'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Card from '@/components/common/Card';
import type { CustomSection } from '@/data/profile';

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function CustomSectionBlock({
  section,
}: {
  section: CustomSection;
}) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="More"
          title={section.title}
          subtitle={section.subtitle}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <Card accent="purple">
            {section.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={section.image}
                alt={section.title}
                className="w-full h-auto rounded-xl mb-6 object-cover max-h-96"
              />
            )}

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                <Sparkles size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {section.title}
              </h3>
            </div>

            <div className="space-y-3">
              {section.content.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
