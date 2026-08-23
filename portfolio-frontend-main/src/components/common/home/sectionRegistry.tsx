import AboutService from '@/components/common/home/AboutService';
import AwardsAndLeadership from '@/components/common/home/AwardsAndLeadership';
import ContactUs from '@/components/common/home/ContactUs';
import CreativeWork from '@/components/common/home/CreativeWork';
import EducationalAndExperience from '@/components/common/home/EducationalAndExperience';
import Gallery from '@/components/common/home/Gallery';
import ProjectSection from '@/components/common/home/ProjectSection';
import ResearchExperience from '@/components/common/home/ResearchExperience';
import SkillSection from '@/components/common/home/SkillsSection';

export const sectionRegistry: Record<
  string,
  { label: string; Component: React.ComponentType }
> = {
  research: { label: 'Research Experience', Component: ResearchExperience },
  about: { label: 'About Me', Component: AboutService },
  skills: { label: 'Skills', Component: SkillSection },
  experience: {
    label: 'Education & Experience',
    Component: EducationalAndExperience,
  },
  awards: { label: 'Awards & Leadership', Component: AwardsAndLeadership },
  gallery: { label: 'Gallery', Component: Gallery },
  projects: { label: 'Projects', Component: ProjectSection },
  'creative-work': { label: 'Creative Work', Component: CreativeWork },
  contact: { label: 'Contact', Component: ContactUs },
};

export const defaultSectionOrder = [
  'research',
  'about',
  'skills',
  'experience',
  'awards',
  'gallery',
  'projects',
  'creative-work',
  'contact',
];
