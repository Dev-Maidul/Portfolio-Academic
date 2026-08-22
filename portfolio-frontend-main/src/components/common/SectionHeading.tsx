'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const underlineAlign = align === 'center' ? 'mx-auto' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`mb-12 md:mb-16 ${alignClass}`}
    >
      {eyebrow && (
        <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-orange-500 dark:text-orange-400 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
        {title}
      </h2>
      <div
        className={`w-20 h-1 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full mt-4 ${underlineAlign}`}
      />
      {subtitle && (
        <p
          className={`text-gray-600 dark:text-gray-400 mt-4 ${align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
