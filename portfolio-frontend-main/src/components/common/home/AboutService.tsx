'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useProfile } from '@/hooks/useProfile';
import SectionHeading from '@/components/common/SectionHeading';

// Dynamically import framer-motion with no SSR
const MotionDiv = dynamic(
  () => import('framer-motion').then(mod => mod.motion.div),
  { ssr: false },
);

const AboutService = () => {
  const profile = useProfile();

  return (
    <section
      id="about"
      className="py-16 px-6 sm:px-0 bg-gradient-to-b from-purple-50/50 via-transparent to-transparent dark:from-purple-500/[0.04] dark:via-transparent dark:to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Get to know me"
          title="About Me"
          subtitle={profile.about.intro}
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Image Section */}
          <MotionDiv
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-80px' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative group">
              <div className="group relative z-10 w-80 lg:w-96 aspect-[4/5] rounded-2xl overflow-hidden border-4 border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 cursor-pointer">

  <Image
    src={profile.aboutImage}
    alt={profile.name}
    fill
    sizes="(max-width: 1024px) 320px, 384px"
    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
  />

  {/* optional soft overlay (very subtle) */}
  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>

</div>

              {/* Animated Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-orange-500 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-30 group-hover:opacity-50 -z-10"></div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-400 rounded-full opacity-70 group-hover:animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-orange-400 rounded-full opacity-70 group-hover:animate-pulse delay-75"></div>
            </div>
          </MotionDiv>
          <div className="lg:col-span-2 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* My Journey */}
              <MotionDiv
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: '-60px' }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-semibold text-purple-600 dark:text-purple-400">
                  My Coding Journey
                </h3>
                <div className="space-y-4">
                  {profile.about.journey.map(item => (
                    <p
                      key={item}
                      className="text-gray-600 dark:text-gray-400 leading-relaxed"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </MotionDiv>

              {/* Beyond Coding */}
              <MotionDiv
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: '-60px' }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-semibold text-purple-600 dark:text-purple-400">
                  Beyond Coding
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  {profile.about.beyondCoding.map(item => (
                    <p key={item} className="leading-relaxed">
                      {item}
                    </p>
                  ))}
                </div>
              </MotionDiv>
            </div>

            {/* What I Love Building */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-60px' }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-semibold text-purple-600 dark:text-purple-400">
                What I Love Building
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[0, 1].map(column => (
                  <ul
                    key={column}
                    className="space-y-3 text-gray-600 dark:text-gray-400"
                  >
                    {profile.about.building
                      .slice(column * 3, column * 3 + 3)
                      .map(item => (
                        <li key={item} className="flex items-start">
                          <span className="text-purple-500 dark:text-purple-400 mr-3 mt-1">
                            -
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>
                ))}
              </div>
            </MotionDiv>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutService;
