'use client';

import { motion } from 'framer-motion';
import { Award, Users } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import SectionHeading from '@/components/common/SectionHeading';
import Card from '@/components/common/Card';

const easeOut = [0.22, 1, 0.36, 1] as const;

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
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              viewport={{ once: true, margin: '-80px' }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Award size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Awards & Scholarships
              </h3>
            </motion.div>

            <div className="space-y-3">
              {profile.awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: easeOut,
                  }}
                  viewport={{ once: true, margin: '-60px' }}
                >
                  <Card accent="purple" padding="compact">
                    <div className="flex items-start gap-3">
                      <Award
                        size={16}
                        className="text-purple-500 dark:text-purple-400 mt-1 flex-shrink-0"
                      />
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                        {award}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Leadership Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              viewport={{ once: true, margin: '-80px' }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Users size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Leadership & Community
              </h3>
            </motion.div>

            <div className="space-y-3">
              {profile.leadership.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: easeOut,
                  }}
                  viewport={{ once: true, margin: '-60px' }}
                >
                  <Card accent="orange" padding="compact">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
