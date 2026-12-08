import { ArrowUp, Github, Instagram, Linkedin } from 'lucide-react';
import { PORTFOLIO_CONFIG, type SocialLinkItem } from '../data/portfolio';

interface FooterProps {
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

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

export function Footer({ onSelectPlaceholderLink }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-[#F4F7FF] dark:bg-[#050814]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <img
                src={PORTFOLIO_CONFIG.logoUrl}
                alt="COGNEXIS logo"
                className="h-8 w-8 object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(56,189,248,0.25)]"
              />
              <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {PORTFOLIO_CONFIG.brand}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
              {PORTFOLIO_CONFIG.footerTagline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-200/80 dark:border-slate-800/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {PORTFOLIO_CONFIG.name} · {PORTFOLIO_CONFIG.brand}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {PORTFOLIO_CONFIG.socials.map((social) =>
              social.isPlaceholder ? (
                <button
                  key={social.id}
                  type="button"
                  aria-label={`${social.label} (Placeholder)`}
                  onClick={() =>
                    onSelectPlaceholderLink({
                      title: `${social.label} Profile (Placeholder)`,
                      url: social.url,
                      note: `Replace this editable placeholder URL in src/data/portfolio.ts with your live ${social.label} link.`,
                    })
                  }
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {getSocialIcon(social.id)}
                </button>
              ) : (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  {getSocialIcon(social.id)}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
