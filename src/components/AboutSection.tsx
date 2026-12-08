import { useState } from 'react';
import { Code2, Database, Layers, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

const HIGHLIGHT_ICONS = [
  <Code2 key="web" className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
  <Smartphone key="android" className="h-5 w-5 text-violet-600 dark:text-violet-400" />,
  <Layers key="uiux" className="h-5 w-5 text-orange-500 dark:text-orange-400" />,
  <Database key="backend" className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-[#F4F7FF] dark:bg-[#090E23] border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0E1533] shadow-lg shadow-slate-900/5 dark:shadow-black/40">
              {!imgError ? (
                <img
                  src={PORTFOLIO_CONFIG.aboutImage}
                  alt="Minimalist architectural studio representation of a modern developer workstation with geometric prisms"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full min-h-[300px] w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950 via-[#0E1533] to-violet-950 p-8 text-center">
                  <Code2 className="h-12 w-12 text-blue-400" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    {PORTFOLIO_CONFIG.brand} Studio
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Web, Android &amp; Full Stack Craft
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/50 to-transparent"
              />
            </div>
          </motion.div>

          {/* Right Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-600 dark:text-blue-400">
              Developer Profile · {PORTFOLIO_CONFIG.experienceLevel}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              About Me
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {PORTFOLIO_CONFIG.aboutDescription}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PORTFOLIO_CONFIG.aboutHighlights.map((area, idx) => (
                <div
                  key={area}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0D1430] p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800/90">
                    {HIGHLIGHT_ICONS[idx]}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      {area}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Core focus area
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
