'use client';
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/common/SectionHeading';
import { FaReact, FaNodeJs, FaAws } from 'react-icons/fa';
import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTailwindcss,
  SiGit,
  SiNextdotjs,
  SiTypescript,
  SiMysql,
  SiGithub,
  SiPostman,
  SiVercel,
  SiFigma,
  SiPostgresql,
  SiDocker,
  SiGithubactions,
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiNumpy,
  SiPandas,
  SiJupyter,
  SiOpenai,
} from 'react-icons/si';

const SkillSection = () => {
  const skillCategories = [
    {
      name: 'AI / Machine Learning',
      skills: [
        { name: 'Python', icon: <SiPython className="w-6 h-6 text-yellow-500" /> },
        {
          name: 'PyTorch',
          icon: <SiPytorch className="w-6 h-6 text-orange-500" />,
        },
        {
          name: 'TensorFlow',
          icon: <SiTensorflow className="w-6 h-6 text-orange-400" />,
        },
        {
          name: 'Scikit-learn',
          icon: <SiScikitlearn className="w-6 h-6 text-orange-600" />,
        },
        { name: 'NumPy', icon: <SiNumpy className="w-6 h-6 text-blue-500" /> },
        { name: 'Pandas', icon: <SiPandas className="w-6 h-6 text-purple-600" /> },
        {
          name: 'Jupyter',
          icon: <SiJupyter className="w-6 h-6 text-orange-500" />,
        },
        {
          name: 'LLMs / RAG',
          icon: <SiOpenai className="w-6 h-6 text-gray-700 dark:text-gray-300" />,
        },
      ],
      gradient: 'from-orange-500 to-purple-600',
      borderColor: 'border-orange-500/30',
    },
    {
      name: 'Frontend',
      skills: [
        {
          name: 'JavaScript',
          icon: <SiJavascript className="w-6 h-6 text-yellow-400" />,
        },
        {
          name: 'TypeScript',
          icon: <SiTypescript className="w-6 h-6 text-blue-500" />,
        },
        { name: 'React', icon: <FaReact className="w-6 h-6 text-cyan-400" /> },
        {
          name: 'Next.js',
          icon: (
            <SiNextdotjs className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          ),
        },
        {
          name: 'Tailwind CSS',
          icon: <SiTailwindcss className="w-6 h-6 text-teal-400" />,
        },
      ],
      gradient: 'from-purple-500 to-purple-600',
      borderColor: 'border-purple-500/30',
    },
    {
      name: 'Backend',
      skills: [
        {
          name: 'Node.js',
          icon: <FaNodeJs className="w-6 h-6 text-green-600" />,
        },
        {
          name: 'Express',
          icon: (
            <SiExpress className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          ),
        },
        {
          name: 'MongoDB',
          icon: <SiMongodb className="w-6 h-6 text-green-500" />,
        },
        { name: 'MySQL', icon: <SiMysql className="w-6 h-6 text-blue-600" /> },
        {
          name: 'PostgreSQL',
          icon: <SiPostgresql className="w-6 h-6 text-blue-500" />,
        },
      ],
      gradient: 'from-orange-500 to-orange-600',
      borderColor: 'border-orange-500/30',
    },
    {
      name: 'Tools',
      skills: [
        { name: 'Git', icon: <SiGit className="w-6 h-6 text-orange-600" /> },
        {
          name: 'GitHub',
          icon: (
            <SiGithub className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          ),
        },
        {
          name: 'Postman',
          icon: <SiPostman className="w-6 h-6 text-orange-500" />,
        },
        {
          name: 'Vercel',
          icon: (
            <SiVercel className="w-6 h-6 text-gray-800 dark:text-gray-400" />
          ),
        },
        {
          name: 'Figma',
          icon: <SiFigma className="w-6 h-6 text-purple-500" />,
        },
        {
          name: 'Docker',
          icon: <SiDocker className="w-6 h-6 text-blue-400" />,
        },
        {
          name: 'AWS',
          icon: <FaAws className="w-6 h-6 text-orange-400" />,
        },
        {
          name: 'CI/CD',
          icon: <SiGithubactions className="w-6 h-6 text-purple-500" />,
        },
      ],
      gradient: 'from-purple-500 to-orange-500',
      borderColor: 'border-purple-500/30',
    },
  ];

  const specializedIn = [
    { name: 'Python', icon: <SiPython />, color: 'text-yellow-500' },
    { name: 'PyTorch', icon: <SiPytorch />, color: 'text-orange-500' },
    {
      name: 'Scikit-learn',
      icon: <SiScikitlearn />,
      color: 'text-orange-600',
    },
    { name: 'React', icon: <FaReact />, color: 'text-cyan-400' },
    {
      name: 'Next.js',
      icon: <SiNextdotjs />,
      color: 'text-gray-700 dark:text-gray-300',
    },
    { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-500' },
    { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-600' },
    { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-500' },
  ];

  return (
    <section id="skills" className="pb-15 md:pb-0 md:py-16 px-6 md:px-0">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Toolbox"
          title="My Skills"
          subtitle="Machine learning research tools alongside the full-stack tech I use to ship products"
        />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-60px' }}
              className={`bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm border ${category.borderColor} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-opacity-50`}
            >
              <div className="mb-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {category.name}
                </h3>
                <div
                  className={`w-16 h-1 bg-gradient-to-r ${category.gradient} mx-auto rounded-full`}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center justify-center p-4 bg-white/50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-500/50 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-medium text-center text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        {/* Specialized In Badge Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 sm:mt-16 w-full"
        >
          <div className="text-center mb-4 sm:mb-6">
            <span className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400">
              Specialized in
            </span>
          </div>

          {/* Badges Container */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 max-w-7xl mx-auto">
            {specializedIn.map(item => (
              <div
                key={item.name}
                className="flex items-center justify-center gap-2 px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-full border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <span className={`${item.color} text-base sm:text-lg md:text-xl`}>
                  {item.icon}
                </span>
                <span
                  className={`hidden sm:inline ${item.color} font-medium text-sm md:text-base whitespace-nowrap`}
                >
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillSection;
