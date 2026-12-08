export interface SocialLinkItem {
  id: 'github' | 'instagram';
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
  gallery?: string[];
  imageFit?: 'cover' | 'contain';
  visualLabel?: string;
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
  contactEmailPlaceholder: 'dhruvitchauhan09@gmail.com',
  contactEmailIsPlaceholder: false,
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'cognexis-dev',
      url: 'https://github.com/cognexis-dev',
      isPlaceholder: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@cognexis.dev',
      url: 'https://instagram.com/cognexis.dev',
      isPlaceholder: false,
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
      id: 'ecommerce-websites',
      title: 'E-commerce Websites',
      category: 'Web Development',
      description: 'Modern e-commerce website projects.',
      details:
        'A modern botanical e-commerce storefront (Ramvan Nursery) focused on responsive product browsing, category filtering, clear typography, intuitive navigation, and smooth cart interactions across desktop and mobile.',
      highlights: [
        'Responsive product grids and clean storefront layouts',
        'Interactive category filtering and cart state management',
        'Modern component architecture built with Next.js and JavaScript',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Next.js'],
      image: '/assets/aistudio/Screenshot__606__dc912f70.png',
      gallery: [
        '/assets/aistudio/Screenshot__606__dc912f70.png',
        '/assets/aistudio/Screenshot__607__c833bd45.png',
        '/assets/aistudio/Screenshot__608__8a6f94ab.png',
        '/assets/aistudio/Screenshot__609__ea8a51e6.png',
      ],
      visualLabel: '4 Screenshots',
      imageFit: 'cover',
      imageAlt: 'E-commerce website storefront hero and product catalog screenshots',
      liveDemoUrl: null,
      githubUrl: 'https://github.com/cognexis-dev/E-Commerce-Website-Demo',
      statusNote: 'Source code available on GitHub; live demo URL can be added in src/data/portfolio.ts when deployed.',
    },
    {
      id: 'jee-prep-tracker',
      title: 'JEE PREP TRACKER',
      category: 'Android App Development',
      description:
        'A dedicated JEE preparation tracker featuring a study dashboard, subject focus timer, and performance analytics.',
      details:
        'Designed for JEE aspirants to monitor daily study hours, track mock test accuracy across Physics, Chemistry, and Mathematics, run focused subject timers with session notes, and inspect prep analytics in a clean mobile interface.',
      highlights: [
        'Dashboard with prep readiness score, mock test averages, and daily study summary',
        'Focused study timer with Physics, Chemistry, and Mathematics chapter selection',
        'Analytics view with timeframe filters and subject accuracy breakdown',
      ],
      technologies: ['Java', 'Firebase'],
      image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.46_PM_b4d35145.jpeg',
      gallery: [
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.46_PM_b4d35145.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.46_PM__1__d90b5efd.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.47_PM_bcc5c222.jpeg',
      ],
      imageFit: 'contain',
      visualLabel: '3 Screenshots',
      imageAlt: 'JEE PREP TRACKER mobile app dashboard, study timer, and analytics screenshots',
      liveDemoUrl: null,
      githubUrl: 'https://github.com/cognexis-dev/JEE-TRACKER-APP-DEMO-',
      statusNote: 'Source code available on GitHub; live demo URL can be added in src/data/portfolio.ts when deployed.',
    },
    {
      id: 'business-website',
      title: 'Business Website',
      category: 'Web Development',
      description:
        'A conversion-focused contractor business website featuring interactive work comparisons and instant quote requests.',
      details:
        'Built for a wall painting contracting business (Chandresh Chauhan), featuring a clear hero call-to-action, an interactive Before & After wall transformation slider, categorized project filtering, WhatsApp quick-chat, and a structured quote request form.',
      highlights: [
        'Interactive Before & After wall preparation comparison slider',
        'Structured free quote request form with property type and finish options',
        'Direct helpline callouts and WhatsApp quick-chat integration',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Next.js'],
      image: '/assets/aistudio/Screenshot__611__4540a6dc.png',
      gallery: [
        '/assets/aistudio/Screenshot__611__4540a6dc.png',
        '/assets/aistudio/Screenshot__614__baaf2199.png',
        '/assets/aistudio/Screenshot__616__2a299182.png',
      ],
      imageFit: 'cover',
      visualLabel: '3 Screenshots',
      imageAlt: 'Business website hero, interactive before-and-after showcase, and quote request form screenshots',
      liveDemoUrl: null,
      githubUrl: 'https://github.com/cognexis-dev/Business-Website',
      statusNote: 'Source code available on GitHub; live demo URL can be added in src/data/portfolio.ts when deployed.',
    },
    {
      id: 'coaching-institute-app',
      title: 'Coaching Institute Management App',
      category: 'Android App Development',
      description:
        'A role-based Android app for Mission Coaching Institute with student portals, owner admin controls, test round analytics, and PDF notes.',
      details:
        'Built to manage daily coaching institute operations with dedicated Student and Owner/Super Admin portals—supporting attendance tracking, PDF study materials, course management across JEE and NEET batches, push notices, and separate MCQ/Mock/Theory test accuracy analytics.',
      highlights: [
        'Student Portal with attendance overview, PDF notes, and round-by-round test progress',
        'Super Admin dashboard for managing teachers, students, notices, and 100 MB PDF uploads',
        'Detailed test accuracy breakdown and performance trend tracking',
      ],
      technologies: ['Java', 'Firebase', 'Android'],
      image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.48_PM__1__df7b975f.jpeg',
      gallery: [
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.48_PM__1__df7b975f.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.47_PM__1__eb98d440.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.48_PM_e05266b5.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.04.49_PM_6cd94203.jpeg',
      ],
      imageFit: 'contain',
      visualLabel: '4 Screenshots',
      imageAlt: 'Coaching Institute Management App student portal, super admin dashboard, courses, and test analytics screenshots',
      liveDemoUrl: null,
      githubUrl: null,
      statusNote: 'Demo and GitHub links are placeholders until public release.',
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
