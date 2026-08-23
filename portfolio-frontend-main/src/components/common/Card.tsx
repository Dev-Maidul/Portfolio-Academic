import type { ReactNode } from 'react';

const accentClasses = {
  purple:
    'border-purple-500/15 dark:border-purple-400/15 hover:border-purple-500/30 dark:hover:border-purple-400/30',
  orange:
    'border-orange-500/15 dark:border-orange-400/15 hover:border-orange-500/30 dark:hover:border-orange-400/30',
};

const paddingClasses = {
  compact: 'p-5',
  default: 'p-6 sm:p-8',
};

export default function Card({
  children,
  accent = 'purple',
  padding = 'default',
  className = '',
}: {
  children: ReactNode;
  accent?: 'purple' | 'orange';
  padding?: 'compact' | 'default';
  className?: string;
}) {
  return (
    <div
      className={`backdrop-blur-md bg-white/40 dark:bg-gray-800/40 border ${accentClasses[accent]} rounded-2xl ${paddingClasses[padding]} shadow-md hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
