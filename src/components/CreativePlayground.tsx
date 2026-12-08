import { useState } from 'react';
import { Braces, Cpu, Layers, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

interface StageItem {
  id: string;
  step: string;
  title: string;
  symbol: string;
  summary: string;
  snippet: string;
  stack: string;
}

const STAGES: StageItem[] = [
  {
    id: 'structure',
    step: '01',
    title: 'Concept & Architecture',
    symbol: '< />',
    summary:
      'Break the idea into clear user journeys, clean component hierarchies, and practical data models before writing a single line of code.',
    snippet: 'type IdeaBlueprint = { goal: string; modules: string[]; responsive: true };',
    stack: 'HTML · UI/UX Design · System Thinking',
  },
  {
    id: 'interface',
    step: '02',
    title: 'Interactive Interface',
    symbol: '{ }',
    summary:
      'Craft accessible, responsive layouts with deliberate typography, light and dark theme balance, and smooth compositor animations.',
    snippet: '<Layout theme={mode} className="grid gap-6 md:grid-cols-2" />',
    stack: 'CSS · JavaScript · Next.js',
  },
  {
    id: 'logic',
    step: '03',
    title: 'Logic & Data Integration',
    symbol: 'fn()',
    summary:
      'Connect frontend views and Android screens to reliable backend endpoints, structured Java classes, and Firebase cloud storage.',
    snippet: 'const result = await syncCollection("batches", { orderedBy: "schedule" });',
    stack: 'Node.js · Java · C++ · Firebase',
  },
  {
    id: 'ship',
    step: '04',
    title: 'Polish & Iterate',
    symbol: '=>',
    summary:
      'Refine edge cases, validate forms and inputs cleanly, test across phone and desktop viewports, and version changes cleanly with GitHub.',
    snippet: 'git commit -m "Refine responsive grid & form validation"',
    stack: 'VS Code · GitHub · Cross-Device Testing',
  },
];

export function CreativePlayground() {
  const [activeId, setActiveId] = useState<string>(STAGES[0].id);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * 16, y: ny * 12 });
  };

  return (
    <section className="py-20 sm:py-24 bg-[#F4F7FF] dark:bg-[#090E23] border-y border-slate-200/70 dark:border-slate-800/60 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.16em] text-blue-600 dark:text-blue-400">
            Engineering Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Turning Ideas Into Reality
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Select any stage below to explore how concepts evolve from early structure into functional web and mobile experiences.
          </p>
        </div>

        {/* Interactive Architectural Diagram */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
          className="relative mt-12 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1126] p-6 sm:p-8 lg:p-10 shadow-lg shadow-slate-900/5 dark:shadow-black/40"
        >
          {/* Floating Geometric Symbols & Connecting Lines Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
          >
            {/* Subtle SVG connecting grid lines */}
            <svg
              className="absolute inset-0 h-full w-full opacity-25 dark:opacity-20"
              viewBox="0 0 1000 420"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="cognexis-flow-line" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
              </defs>
              <path
                d="M 80 120 C 260 40, 420 200, 620 110 S 860 150, 940 90"
                fill="none"
                stroke="url(#cognexis-flow-line)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M 60 320 C 280 260, 520 380, 740 280 S 880 320, 950 290"
                fill="none"
                stroke="url(#cognexis-flow-line)"
                strokeWidth="1.5"
                opacity="0.7"
              />
            </svg>

            {/* Parallax geometric shapes & floating code glyphs */}
            <div
              style={{
                transform: `translate3d(${pointerOffset.x * 0.6}px, ${pointerOffset.y * 0.6}px, 0)`,
                transition: 'transform 250ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="hidden sm:block absolute top-6 right-8 font-mono text-sm font-semibold text-blue-500/35 dark:text-blue-400/30"
            >
              &lt;Cognexis /&gt;
            </div>
            <div
              style={{
                transform: `translate3d(${-pointerOffset.x * 0.8}px, ${-pointerOffset.y * 0.8}px, 0)`,
                transition: 'transform 250ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="hidden sm:flex absolute bottom-6 right-12 h-14 w-14 rotate-12 items-center justify-center rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-500/10 to-blue-500/10 font-mono text-xs text-violet-500/50 dark:text-violet-300/40"
            >
              {'{ }'}
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            {/* Stage Selector Nodes */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {STAGES.map((stage) => {
                const isSelected = stage.id === activeId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveId(stage.id)}
                    className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40 shadow-sm'
                        : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0E1533]/70 hover:border-blue-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {stage.step}.
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 group-hover:text-violet-500 transition-colors">
                        {stage.symbol}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {stage.stack}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector Card */}
            <div className="lg:col-span-6">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#080D21] p-6 text-slate-100 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    {activeStage.id === 'structure' && <Layers className="h-4 w-4 text-blue-400" />}
                    {activeStage.id === 'interface' && <Braces className="h-4 w-4 text-violet-400" />}
                    {activeStage.id === 'logic' && <Cpu className="h-4 w-4 text-orange-400" />}
                    {activeStage.id === 'ship' && <Terminal className="h-4 w-4 text-blue-400" />}
                    <span className="font-display text-sm font-semibold text-white">
                      {activeStage.step}. {activeStage.title}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    {activeStage.symbol}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {activeStage.summary}
                </p>

                <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800 bg-[#050816] p-4">
                  <code className="font-mono text-xs sm:text-sm text-blue-300 whitespace-pre">
                    {activeStage.snippet}
                  </code>
                </div>

                <p className="mt-4 font-mono text-xs text-slate-400">
                  Focus: {activeStage.stack}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
