import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CreativePlayground } from './components/CreativePlayground';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { PlaceholderLinkModal } from './components/PlaceholderLinkModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [placeholderModal, setPlaceholderModal] = useState<{
    title: string;
    url: string;
    note: string;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('cognexis-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 dark:bg-[#060918] dark:text-slate-100">
        <PageLoader />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection
            theme={theme}
            onSelectPlaceholderLink={setPlaceholderModal}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectPlaceholderLink={setPlaceholderModal} />
          <ServicesSection />
          <CreativePlayground />
          <ContactSection onSelectPlaceholderLink={setPlaceholderModal} />
        </main>

        <Footer onSelectPlaceholderLink={setPlaceholderModal} />

        <PlaceholderLinkModal
          item={placeholderModal}
          onClose={() => setPlaceholderModal(null)}
        />
      </div>
    </MotionConfig>
  );
}
