'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FolderKanban,
  FlaskConical,
  FileEdit,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { getProjects } from '@/lib/projectsStore';
import { getResearch } from '@/lib/contentStore';

const Page = () => {
  const [projectCount, setProjectCount] = useState<number | null>(null);
  const [researchCount, setResearchCount] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      const [projects, research] = await Promise.all([
        getProjects(),
        getResearch(),
      ]);
      setProjectCount(projects.length);
      setResearchCount(research.length);
    }
    load();
  }, []);

  const quickLinks = [
    {
      title: 'Site Content',
      description: 'Edit hero, about, education, experience, contact & more',
      href: '/admin/content',
      icon: FileEdit,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Projects',
      description: 'Add, edit, or remove portfolio projects',
      href: '/admin/projects',
      icon: FolderKanban,
      color: 'from-orange-500 to-orange-600',
    },
    {
      title: 'View Live Site',
      description: 'See the public portfolio as visitors see it',
      href: '/',
      icon: ExternalLink,
      color: 'from-purple-500 to-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-3 sm:p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
            Manage your portfolio content from here.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 md:p-6 flex items-center gap-4">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl flex-shrink-0">
              <FolderKanban size={22} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Projects
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {projectCount ?? '—'}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 md:p-6 flex items-center gap-4">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl flex-shrink-0">
              <FlaskConical size={22} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Research Papers
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {researchCount ?? '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {quickLinks.map(link => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 md:p-6 hover:shadow-md transition-shadow"
              >
                <div
                  className={`bg-gradient-to-br ${link.color} w-11 h-11 rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                  {link.title}
                  <ArrowRight
                    size={14}
                    className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-purple-500"
                  />
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {link.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Page;
