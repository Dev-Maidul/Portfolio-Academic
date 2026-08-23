export type Project = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  category: string;
  technologies: string[];
  price: number;
  duration: string;
  rating: number;
  featured: boolean;
  videoUrl?: string;
  liveUrl?: string;
  order?: number;
  active?: boolean;
};

export const defaultProjects: Project[] = [
  {
    _id: 'jonoprio',
    title: 'Jonoprio.com — Multi-Vendor E-Commerce Platform',
    description:
      'Founded and built a multi-vendor e-commerce platform with role-based vendor, administrator, and customer dashboards, live sales analytics, security monitoring, and suspicious-login detection. Recurring failures handling Bangla and Bangla-English code-mixed customer queries motivated my research interest in low-resource language AI.',
    images: ['/images/projects/jonoprio.svg'],
    category: 'Full-Stack / E-Commerce',
    technologies: [
      'React.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Firebase Authentication',
      'REST APIs',
      'React Query',
      'React Hook Form',
    ],
    price: 0,
    duration: 'Ongoing',
    rating: 5,
    featured: true,
    liveUrl: '',
    order: 0,
    active: true,
  },
  {
    _id: 'ielts-abroad',
    title: 'IELTS Abroad — IELTS Preparation & Study-Abroad Platform',
    description:
      'Founded and coordinate an online platform providing free IELTS preparation and study-abroad guidance for Bangladeshi learners. Coordinated 38 volunteer speakers from 20+ countries to record free mock speaking tests, published across web, Facebook, and YouTube. Direct exposure to the cost of human-dependent speaking assessment revealed the need for scalable automated evaluation in low-resource languages.',
    images: ['/images/projects/ielts-abroad.svg'],
    category: 'EdTech / Community Platform',
    technologies: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    price: 0,
    duration: 'Ongoing',
    rating: 5,
    featured: true,
    liveUrl: '',
    order: 1,
    active: true,
  },
  {
    _id: 'osa-ecg-classification',
    title: 'Obstructive Sleep Apnoea Classification from ECG Signals',
    description:
      'Academic research project (CUPB): built an end-to-end classification workflow for ECG-based obstructive sleep apnoea detection, reaching 88% accuracy on the project dataset with no prior machine learning background. Completed the accompanying literature review and research proposal, gaining practical experience in preprocessing, feature engineering, model evaluation, and communicating results from a health-AI problem.',
    images: ['/images/projects/osa-ecg.svg'],
    category: 'AI / Machine Learning',
    technologies: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib'],
    price: 0,
    duration: 'Course project',
    rating: 5,
    featured: false,
    liveUrl: '',
    order: 2,
    active: true,
  },
];
