'use client';

import { motion } from 'framer-motion';
import { FlaskConical, CheckCircle2 } from 'lucide-react';
import { useResearch } from '@/hooks/useResearch';
import SectionHeading from '@/components/common/SectionHeading';

export default function ResearchExperience() {
  const researchExperience = useResearch();

  return (
    <section
      id="research"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50/40 via-transparent to-transparent dark:from-orange-500/[0.03] dark:via-transparent dark:to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Publications"
          title="Research Experience"
          subtitle="Empirical machine learning research on high-dimensional data"
        />

        <div className="space-y-6">
          {researchExperience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/40 dark:bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 dark:border-purple-400/20 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <FlaskConical size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full text-xs font-semibold uppercase tracking-wide">
                  {item.status}
                </span>
              </div>

              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-5">
                {item.venue}
              </p>

              <ul className="space-y-3">
                {item.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      size={16}
                      className="text-purple-500 dark:text-purple-400 mt-1 flex-shrink-0"
                    />
                    <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
