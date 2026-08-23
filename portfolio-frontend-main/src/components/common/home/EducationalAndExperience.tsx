'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import SectionHeading from '@/components/common/SectionHeading';
import Card from '@/components/common/Card';

const easeOut = [0.22, 1, 0.36, 1] as const;

const EducationalAndExperience = () => {
  const profile = useProfile();

  return (
    <section id="experience" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Background" title="Education & Experience" />

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {/* Education Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              viewport={{ once: true, margin: '-80px' }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <GraduationCap size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Education
              </h3>
            </motion.div>

            <div className="relative">
              {profile.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: easeOut,
                  }}
                  viewport={{ once: true, margin: '-60px' }}
                  className="relative pl-8 pb-10 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 ring-4 ring-purple-500/15" />
                  {/* Connecting line */}
                  {index < profile.education.length - 1 && (
                    <div className="absolute left-[6.5px] top-5 bottom-0 w-px bg-gradient-to-b from-purple-400/50 to-purple-400/10" />
                  )}

                  <Card accent="purple" padding="compact">
                    <div className="flex items-center gap-2 text-xs font-medium text-purple-600 dark:text-purple-400 mb-2">
                      <Calendar size={13} />
                      <span>{edu.year}</span>
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-1 leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500 text-xs">
                      <MapPin size={12} />
                      <span>{edu.location}</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              viewport={{ once: true, margin: '-80px' }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Briefcase size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Experience
              </h3>
            </motion.div>

            <div className="relative">
              {profile.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: easeOut,
                  }}
                  viewport={{ once: true, margin: '-60px' }}
                  className="relative pl-8 pb-10 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 ring-4 ring-orange-500/15" />
                  {/* Connecting line */}
                  {index < profile.experience.length - 1 && (
                    <div className="absolute left-[6.5px] top-5 bottom-0 w-px bg-gradient-to-b from-orange-400/50 to-orange-400/10" />
                  )}

                  <Card accent="orange" padding="compact">
                    <div className="flex items-center gap-2 text-xs font-medium text-orange-600 dark:text-orange-400 mb-2">
                      <Calendar size={13} />
                      <span>{exp.period}</span>
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-1 leading-snug">
                      {exp.title}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                      {exp.company}
                    </p>
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500 text-xs mb-3">
                      <MapPin size={12} />
                      <span>{exp.location}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {exp.description}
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
};

export default EducationalAndExperience;
