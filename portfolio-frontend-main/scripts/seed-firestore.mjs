// One-time script to seed/reset Firestore with the site's default content.
// Firestore rules require auth for writes, so pass admin credentials:
// Run with: node scripts/seed-firestore.mjs <admin-email> <admin-password>
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, collection } from 'firebase/firestore';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBrts4AjHpUVj0AIACI-HvSwukbO7ZNbto',
  authDomain: 'even-plating-311409.firebaseapp.com',
  projectId: 'even-plating-311409',
  storageBucket: 'even-plating-311409.firebasestorage.app',
  messagingSenderId: '229562720844',
  appId: '1:229562720844:web:e6854e83bbd3bf4d718ae9',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const ADMIN_EMAIL = process.argv[2];
const ADMIN_PASSWORD = process.argv[3];

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error(
    'Usage: node scripts/seed-firestore.mjs <admin-email> <admin-password>',
  );
  process.exit(1);
}

await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);

const defaultProfile = {
  sectionOrder: [
    'research',
    'about',
    'skills',
    'experience',
    'awards',
    'projects',
    'creative-work',
    'contact',
  ],
  name: 'Md Maidul Islam',
  firstName: 'Maidul',
  lastName: 'Islam',
  initials: 'MI',
  location: 'Beijing, China',
  availableFor:
    'Open to research collaboration, TA/mentoring roles, and remote development work',
  headline: 'AI/ML Researcher | Teaching Assistant | Full-Stack Developer',
  roles: [
    'AI/ML Researcher',
    'Machine Learning Engineer',
    'Teaching Assistant',
    'Full-Stack Developer',
  ],
  summary:
    'Final-year Computer Science and Technology student at China University of Petroleum, Beijing, and a full scholarship recipient. I research machine learning theory and high-dimensional data mining, mentor 200+ international students as a Teaching Assistant, and build production web platforms for e-commerce and language-learning use cases.',
  resumePath: '/Md_Maidul_Islam_CV.pdf',
  heroImage: '/images/smile face.jpeg',
  aboutImage: '/images/Amazon.png',
  metadata: {
    title: 'Md Maidul Islam',
    description:
      'AI/ML Researcher specializing in machine learning theory & high-dimensional data mining (Python, PyTorch, Scikit-learn), also building full-stack web platforms (React, Next.js, Node.js)',
  },
  contact: {
    email: 'maidulislammanik8991@gmail.com',
    phone: '+86 131 6175 0176',
    whatsappUrl: 'https://wa.me/8613161750176',
    availability: 'Mon-Fri, flexible across time zones (Beijing, UTC+8)',
    responseTime: 'Usually within 24 hours',
  },
  socialLinks: [
    { platform: 'GitHub', url: 'https://github.com/Dev-Maidul' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/maidul-devs' },
    { platform: 'Website', url: 'https://maiduldevs.netlify.app' },
  ],
  about: {
    intro:
      'Get to know me better — my research, my teaching, and what I love to build',
    journey: [
      "I'm a final-year Computer Science and Technology student at China University of Petroleum, Beijing, on a full scholarship. My research spans machine learning theory, high-dimensional data mining, representation learning, low-resource language AI, retrieval-augmented generation, and efficient AI deployment.",
      'I led the random-projection experiments and unified scaling-law analysis in a five-author manuscript on high-dimensional data mining, currently under review at Data Mining and Knowledge Discovery (Springer). On the engineering side, I build full-stack platforms end to end — from a multi-vendor e-commerce marketplace to an IELTS preparation community.',
    ],
    beyondCoding: [
      'I mentor 200+ international students as a Teaching Assistant for C Programming, running weekly office hours and diagnosing the specific conceptual gap behind an error rather than re-explaining a topic in full.',
      'I run two YouTube channels and a Facebook page for IELTS speaking practice and programming problem-solving content, and I coordinate 38 volunteer speakers from 20+ countries recording free mock speaking tests for Bangladeshi learners.',
    ],
    building: [
      'Empirical ML research — scaling laws, dimensionality reduction, statistical validation',
      'Full-stack platforms with React, Next.js, Node.js, and MongoDB',
      'RAG, embeddings, and semantic search systems',
      'Low-resource language AI, especially Bangla and code-mixed text',
      'Tools that make learning and assessment more accessible',
      'Reproducible, well-documented research code',
    ],
  },
  education: [
    {
      degree: 'B.Sc. in Computer Science and Technology',
      institution:
        'China University of Petroleum, Beijing — College of Artificial Intelligence',
      location: 'Beijing, China',
      year: 'Sep 2023 – Jun 2027 (expected)',
    },
    {
      degree: 'Diploma in Engineering (Computer Technology)',
      institution:
        'Image Polytechnic Institute, Rangpur — Bangladesh Technical Education Board',
      location: 'Rangpur, Bangladesh',
      year: '2017–18 session (graduated 2022)',
    },
  ],
  experience: [
    {
      title: 'Teaching Assistant — C Programming',
      company: 'China University of Petroleum, Beijing',
      location: 'Beijing, China',
      period: 'Mar 2024 – Present',
      description:
        'Mentor 200+ international students in C programming, logic building, debugging, and problem decomposition. Conduct weekly office hours, review assignments, and support lecture preparation.',
    },
    {
      title: 'Founder & Developer',
      company: 'Jonoprio.com (Multi-Vendor E-Commerce Platform)',
      location: 'Remote',
      period: 'Live',
      description:
        'Built role-based vendor, administrator, and customer dashboards with live sales analytics, security monitoring, and suspicious-login detection using React.js, Express.js, MongoDB, and Firebase Authentication.',
    },
    {
      title: 'Founder & Coordinator',
      company: 'IELTS Abroad',
      location: 'Remote',
      period: 'Live',
      description:
        'Developed and manage an online platform providing free IELTS preparation and study-abroad guidance, coordinating 38 volunteer speakers from 20+ countries for free mock speaking tests.',
    },
    {
      title: 'Web Development — Industrial Attachment',
      company: 'Inspired IT',
      location: 'Bangladesh',
      period: 'Dec 2021 – Mar 2022',
      description:
        'Developed and deployed full-stack web applications in a professional production environment as part of the diploma programme requirement.',
    },
  ],
  topSkills: [
    'Python & Machine Learning (PyTorch, Scikit-learn)',
    'React & Next.js',
    'TypeScript',
    'Node.js & Express',
    'MongoDB & PostgreSQL',
  ],
  footerSummary:
    'AI/ML researcher and full-stack developer turning research questions and real-world problems into working systems — from scaling-law experiments to production web platforms.',
  awards: [
    'CUPB Full Scholarship — Merit-based scholarship for international study at China University of Petroleum, Beijing (2023–present).',
    'DTE Technical Education Stipend — Government stipend during the Diploma in Engineering (2018–2022).',
    'Best Book Reviewer Award, Rangpur Division — Bangladesh Technical Education Board.',
    'Class Achievement Award — First position in the annual examination at the Upazila level (2010–2011).',
    'Primary School Merit Scholarship — Ministry of Primary and Mass Education, Bangladesh (2008).',
    'Prothom Alo Bondhushava Award — Recognition for participation and achievement (2008).',
  ],
  leadership: [
    {
      title: 'English Language Association, CUPB',
      description:
        'Active member supporting communication workshops and campus activities for Chinese and international students.',
    },
    {
      title: 'IELTS Abroad',
      description:
        'Coordinated volunteers and speaking-practice participants across multiple countries, managing schedules, communication, and learner support.',
    },
    {
      title: 'Apnar Mask Kotay Campaign, BEXIMCO Pharma',
      description:
        'Public-health awareness volunteering during the COVID-19 period.',
    },
    {
      title: 'CUPB Campus Engagement',
      description:
        'Silk Road Youth Readers Hub, sports meetings, health-education programmes, fire-prevention training, and cultural performances.',
    },
  ],
  creativeWork: {
    intro: [
      'Run 2 YouTube channels and a Facebook page ("IELTSAbroad") producing IELTS Speaking mock-test content — recorded 8+ mock-test sessions with students from 10+ countries so far (target: 20 countries).',
      'Run a second channel ("Md Maidul Islam") producing programming problem-solving content to help build logical thinking.',
    ],
    links: [
      {
        label: 'YouTube Channel',
        url: 'https://www.youtube.com/@IELTSAbroadbd',
      },
      { label: 'Facebook Page', url: 'https://www.facebook.com/ieltsabroad' },
      {
        label: 'Programming Channel',
        url: 'https://www.youtube.com/@maidul8991',
      },
      { label: 'Website', url: 'https://ieltsabroad.com/' },
    ],
    videos: [],
  },
};

const defaultResearch = [
  {
    title:
      'When Do Distance-Based Methods Fail? Empirical Scaling Laws and Actionable Thresholds for High-Dimensional Data Mining',
    status: 'Under Review',
    venue:
      'Manuscript under review, Data Mining and Knowledge Discovery (Springer); Research Square, Jun 2026; equal contribution',
    bullets: [
      'Led the Johnson–Lindenstrauss projection experiments: implemented and compared dense Gaussian, sparse Achlioptas, and structured random projections in Python across compression ratios at d = 500 and d = 1,000, fitting mean distortion to a power law (d⁻⁰·⁹⁴⁴, R² = 0.985) and validating it with bootstrap resampling.',
      'Established that structured projections achieve the lowest distortion at every compression ratio tested — 1% failure at ε = 0.1 under 25% compression from d = 1,000, against 2.5% for Gaussian and 13% for sparse constructions.',
      "Synthesised the paper's four empirical scaling laws into a unified comparative hierarchy on a common log-log framework, showing that the phenomenon with the steepest decay rate is not the one that fails practitioners first.",
      "Authored the dataset-overview and sample-size robustness appendices: catalogued intrinsic-dimension estimates across 14 public embedding datasets spanning text, vision, and biology, and verified the paper's central −0.623 exponent held within one standard error across n ∈ {500–50,000}.",
    ],
  },
];

const defaultProjects = [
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
  },
];

async function seed() {
  console.log('Seeding content/profile ...');
  await setDoc(doc(db, 'content', 'profile'), defaultProfile);

  console.log('Seeding content/research ...');
  await setDoc(doc(db, 'content', 'research'), { items: defaultResearch });

  console.log('Seeding projects collection ...');
  for (const project of defaultProjects) {
    const { _id, ...data } = project;
    await setDoc(doc(collection(db, 'projects'), _id), data);
  }

  console.log('Done. Seeded profile, research, and', defaultProjects.length, 'projects.');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
