import { ArrowRight, Code2, Github, Instagram, Linkedin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type SocialLinkItem } from '../data/portfolio';
import { HeroScene3D } from './HeroScene3D';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}

function getSocialIcon(id: SocialLinkItem['id']) {
  switch (id) {
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" />;
  }
}

export function HeroSection({ theme, onSelectPlaceholderLink }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Subtle animated ambient background mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-3xl" />
        <div className="absolute top-20 right-1/6 h-80 w-80 rounded-full bg-violet-500/10 dark:bg-violet-600/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-orange-400/10 dark:bg-orange-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Developer Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
              {PORTFOLIO_CONFIG.greeting}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white text-balance">
              {PORTFOLIO_CONFIG.name}
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-600 via-violet-600 to-orange-500 dark:from-blue-400 dark:via-violet-400 dark:to-orange-400 bg-clip-text text-transparent">
              {PORTFOLIO_CONFIG.title}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {PORTFOLIO_CONFIG.heroDescription}
            </p>

            {/* Brand Statement */}
            <div className="mt-6 flex items-center gap-3 text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200">
              <Sparkles className="h-4 w-4 shrink-0 text-orange-500 dark:text-orange-400" />
              <span>{PORTFOLIO_CONFIG.brandStatement}</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:from-blue-500 hover:to-violet-500 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-blue-400 dark:hover:text-blue-300 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <Code2 className="h-4 w-4" />
                <span>Let&apos;s Connect</span>
              </button>
            </div>

            {/* Social Links (editable placeholder URLs until real profiles are added) */}
            <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-slate-200/80 dark:border-slate-800/80 pt-6">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Connect
              </span>
              <div className="flex flex-wrap items-center gap-4">
                {PORTFOLIO_CONFIG.socials.map((social) =>
                  social.isPlaceholder ? (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() =>
                        onSelectPlaceholderLink({
                          title: `${social.label} Profile (Placeholder)`,
                          url: social.url,
                          note: `Replace this editable placeholder URL in src/data/portfolio.ts with your live ${social.label} profile link.`,
                        })
                      }
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {getSocialIcon(social.id)}
                      <span>{social.label}</span>
                    </button>
                  ) : (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                    >
                      {getSocialIcon(social.id)}
                      <span>{social.label}</span>
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Developer Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-stretch"
          >
            <HeroScene3D theme={theme} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
