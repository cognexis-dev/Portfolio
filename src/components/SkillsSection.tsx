import { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type SkillItem } from '../data/portfolio';

type FilterCategory = 'All' | SkillItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Programming',
  'Development Tools',
  'Design',
];

function getAccentStyles(accent: SkillItem['accent']) {
  switch (accent) {
    case 'blue':
      return 'bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60';
    case 'purple':
      return 'bg-violet-50 text-violet-700 border-violet-200/70 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60';
    case 'orange':
      return 'bg-orange-50 text-orange-700 border-orange-200/70 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800/60';
    case 'navy':
      return 'bg-slate-100 text-slate-800 border-slate-300/70 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700';
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? PORTFOLIO_CONFIG.skills
      : PORTFOLIO_CONFIG.skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 bg-white dark:bg-[#060918]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-violet-600 dark:text-violet-400">
              Tech Stack &amp; Tools
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              My Technologies
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-100/80 dark:bg-[#0B1126] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                    active
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-slate-800 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex items-start gap-4 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/60 dark:bg-[#0B1126] p-5 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:-translate-y-1 transition-all duration-200"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-semibold transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3 ${getAccentStyles(
                  skill.accent
                )}`}
              >
                {skill.symbol}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white truncate">
                    {skill.name}
                  </h3>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {skill.category}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
