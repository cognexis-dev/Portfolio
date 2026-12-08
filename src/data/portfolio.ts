export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Programming' | 'Development Tools' | 'Design';
  summary: string;
  symbol: string;
  accent: 'blue' | 'purple' | 'orange' | 'navy';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveDemoUrl: string | null;
  githubUrl: string | null;
  statusNote: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
  accent: 'blue' | 'purple' | 'orange' | 'indigo';
}

export const PORTFOLIO_CONFIG = {
  brand: 'COGNEXIS',
  logoUrl: '/assets/aistudio/Glossy_Cyan_Interlocking_Loop_Logo_04f42bf8.png',
  name: 'Dhruvit Chauhan',
  greeting: "HELLO, I'M",
  title: 'Full Stack Web & App Developer',
  experienceLevel: 'Growing Developer',
  heroDescription:
    'I build modern digital experiences through web development, Android applications and creative problem-solving.',
  brandStatement: 'Turning Ideas Into Digital Reality.',
  footerTagline: 'Building Digital Experiences Through Code & Creativity.',
  aboutDescription:
    "I'm Dhruvit Chauhan, a growing developer passionate about building modern websites, Android applications and digital experiences. I enjoy exploring technologies, learning new concepts and turning ideas into functional products.",
  aboutImage: '/src/assets/images/about_workspace_abstract_1796745728098.jpg',
  aboutHighlights: [
    'Web Development',
    'Android Development',
    'UI/UX Design',
    'Backend Development',
  ],
  contactEmailPlaceholder: 'contact@cognexis.example',
  contactEmailIsPlaceholder: true,
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/your-username',
      url: 'https://github.com/your-username',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/your-profile',
      url: 'https://linkedin.com/in/your-profile',
      isPlaceholder: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: 'instagram.com/your-handle',
      url: 'https://instagram.com/your-handle',
      isPlaceholder: true,
    },
  ] as SocialLinkItem[],
  skills: [
    {
      name: 'HTML',
      category: 'Frontend',
      summary: 'Semantic document structure and accessible web markup.',
      symbol: '< />',
      accent: 'orange',
    },
    {
      name: 'CSS',
      category: 'Frontend',
      summary: 'Responsive layouts, Flexbox, Grid, and clean visual styling.',
      symbol: '{ }',
      accent: 'blue',
    },
    {
      name: 'JavaScript',
      category: 'Frontend',
      summary: 'Interactive browser logic, DOM control, and async flows.',
      symbol: 'JS',
      accent: 'orange',
    },
    {
      name: 'Next.js',
      category: 'Frontend',
      summary: 'Modern React web applications, routing, and structured UI.',
      symbol: 'N',
      accent: 'navy',
    },
    {
      name: 'Node.js',
      category: 'Backend',
      summary: 'Server-side JavaScript runtime for APIs and backend logic.',
      symbol: 'Node',
      accent: 'blue',
    },
    {
      name: 'Firebase',
      category: 'Backend',
      summary: 'Cloud database integration, authentication, and app data sync.',
      symbol: 'FB',
      accent: 'orange',
    },
    {
      name: 'C++',
      category: 'Programming',
      summary: 'Core programming logic, problem-solving, and data structures.',
      symbol: 'C++',
      accent: 'purple',
    },
    {
      name: 'Java',
      category: 'Programming',
      summary: 'Object-oriented programming and Android application logic.',
      symbol: 'Java',
      accent: 'blue',
    },
    {
      name: 'Visual Studio Code',
      category: 'Development Tools',
      summary: 'Primary code editor for web and full stack workflows.',
      symbol: 'VSC',
      accent: 'blue',
    },
    {
      name: 'GitHub',
      category: 'Development Tools',
      summary: 'Version control, repository organization, and code tracking.',
      symbol: 'Git',
      accent: 'purple',
    },
    {
      name: 'UI/UX Design',
      category: 'Design',
      summary: 'Clean, intuitive, and user-focused interface layouts.',
      symbol: 'UI',
      accent: 'purple',
    },
  ] as SkillItem[],
  projects: [
    {
      id: 'coaching-institute-app',
      title: 'Coaching Institute Management App',
      category: 'Android App Development',
      description: 'A coaching institute management application project.',
      details:
        'Designed to streamline everyday academic administration for a coaching institute—organizing student records, batch information, and structured backend data storage on mobile.',
      highlights: [
        'Structured mobile interface tailored for institute workflows',
        'Real-time cloud data integration with Firebase',
        'Clean Java-based Android application architecture',
      ],
      technologies: ['Java', 'Firebase'],
      image: '/src/assets/images/project_coaching_app_1796745726857.jpg',
      imageAlt: 'Conceptual 3D architectural representation of layered mobile app screens for the Coaching Institute Management App',
      liveDemoUrl: null,
      githubUrl: null,
      statusNote: 'Placeholder links — update liveDemoUrl and githubUrl in src/data/portfolio.ts when published.',
    },
    {
      id: 'ecommerce-websites',
      title: 'E-commerce Websites',
      category: 'Web Development',
      description: 'Modern e-commerce website projects.',
      details:
        'A collection of modern e-commerce web storefronts focused on responsive product browsing, clear typography, intuitive navigation, and smooth user journeys across desktop and mobile.',
      highlights: [
        'Responsive product grids and clean storefront layouts',
        'Interactive client-side browsing and state management',
        'Modern component architecture built with Next.js and JavaScript',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Next.js'],
      image: '/src/assets/images/project_ecommerce_web_1796745727679.jpg',
      imageAlt: 'Conceptual 3D architectural representation of modular web storefront layouts for E-commerce Websites',
      liveDemoUrl: null,
      githubUrl: null,
      statusNote: 'Placeholder links — update liveDemoUrl and githubUrl in src/data/portfolio.ts when published.',
    },
  ] as ProjectItem[],
  services: [
    {
      number: '01',
      id: 'web-development',
      title: 'Web Development',
      description: 'Modern, responsive and user-friendly websites.',
      focusAreas: ['Responsive Layouts', 'Next.js & Modern JS', 'Clean Performance'],
      accent: 'blue',
    },
    {
      number: '02',
      id: 'android-development',
      title: 'Android App Development',
      description: 'Functional Android application development.',
      focusAreas: ['Java Architecture', 'Firebase Integration', 'Mobile Usability'],
      accent: 'purple',
    },
    {
      number: '03',
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      description: 'Clean, intuitive and user-focused interfaces.',
      focusAreas: ['Visual Hierarchy', 'Interactive Flows', 'Accessible Contrast'],
      accent: 'orange',
    },
    {
      number: '04',
      id: 'backend-development',
      title: 'Backend Development',
      description: 'Backend functionality and database integration.',
      focusAreas: ['Node.js Services', 'Firebase Data Models', 'API Integration'],
      accent: 'indigo',
    },
  ] as ServiceItem[],
};
