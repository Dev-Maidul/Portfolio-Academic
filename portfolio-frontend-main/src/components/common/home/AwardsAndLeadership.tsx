'use client';

import { motion } from 'framer-motion';
import { Award, Users } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import SectionHeading from '@/components/common/SectionHeading';

export default function AwardsAndLeadership() {
  const profile = useProfile();

  return (
    <section
      id="awards"
      className="py-16 px-4 bg-gradient-to-b from-orange-50/50 via-transparent to-transparent dark:from-orange-500/[0.04] dark:via-transparent dark:to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Recognition" title="Awards & Leadership" />

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {/* Awards Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Award size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Awards & Scholarships
              </h3>
            </div>

            <div className="space-y-3">
              {profile.awards.map((award, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 backdrop-blur-md bg-white/40 dark:bg-gray-800/40 rounded-xl p-4 shadow-md border border-purple-500/10 dark:border-purple-400/10 hover:shadow-lg hover:border-purple-500/30 transition-all duration-300"
                >
                  <Award
                    size={16}
                    className="text-purple-500 dark:text-purple-400 mt-1 flex-shrink-0"
                  />
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    {award}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leadership Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Users size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Leadership & Community
              </h3>
            </div>

            <div className="space-y-3">
              {profile.leadership.map((item, index) => (
                <div
                  key={index}
                  className="backdrop-blur-md bg-white/40 dark:bg-gray-800/40 rounded-xl p-4 shadow-md border border-orange-500/10 dark:border-orange-400/10 hover:shadow-lg hover:border-orange-500/30 transition-all duration-300"
                >
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
