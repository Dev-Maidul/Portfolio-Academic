'use client';

import { motion } from 'framer-motion';
import { Globe, Code2, ArrowUpRight, Sparkles } from 'lucide-react';
import { FaYoutube, FaFacebook } from 'react-icons/fa';
import { useProfile } from '@/hooks/useProfile';
import SectionHeading from '@/components/common/SectionHeading';
import VideoCarousel from '@/components/common/home/VideoCarousel';
import Card from '@/components/common/Card';

const easeOut = [0.22, 1, 0.36, 1] as const;

function getLinkIcon(label: string) {
  const key = label.toLowerCase();
  if (key.includes('programming')) return { Icon: Code2, color: 'text-purple-500' };
  if (key.includes('youtube')) return { Icon: FaYoutube, color: 'text-red-600' };
  if (key.includes('facebook')) return { Icon: FaFacebook, color: 'text-blue-600' };
  return { Icon: Globe, color: 'text-purple-600' };
}

export default function CreativeWork() {
  const profile = useProfile();

  return (
    <section id="creative-work" className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Beyond the code" title="Creative Work" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <Card accent="purple">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                <Sparkles size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Content Creation
              </h3>
            </div>

            <div className="space-y-3 mb-6">
              {profile.creativeWork.intro.map((line, i) => (
                <p
                  key={i}
                  className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed"
                >
                  {line}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {profile.creativeWork.links.map((link, i) => {
                const { Icon, color } = getLinkIcon(link.label);
                return (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-purple-500/50 hover:shadow-md transition-all duration-300"
                  >
                    <Icon className={`${color} w-4 h-4`} />
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-500"
                    />
                  </a>
                );
              })}
            </div>

            <VideoCarousel videos={profile.creativeWork.videos} />
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
