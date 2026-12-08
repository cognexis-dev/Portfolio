import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Eye, FolderGit2, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}

function ProjectCard({
  project,
  onOpenDetails,
  onSelectPlaceholderLink,
}: {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 6).toFixed(2)),
      rotateY: Number((px * 7).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B1126] shadow-md shadow-slate-900/5 dark:shadow-black/30 hover:border-blue-400/70 dark:hover:border-blue-500/60"
    >
      {/* Thumbnail Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B122D] via-[#131C45] to-[#1D1542] p-6 text-center">
            <Layers className="h-10 w-10 text-blue-400" />
            <span className="mt-3 font-display text-base font-semibold text-white">
              {project.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
          <span className="font-medium">{project.category}</span>
          <span className="font-mono text-slate-300">Concept Visual</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {project.title}
        </h3>

        {/* Clean unboxed technology list (zero pill enclosures) */}
        <p className="mt-2 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
          {project.technologies.join(' · ')}
        </p>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {/* Actions */}
        <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Details</span>
          </button>

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onSelectPlaceholderLink({
                  title: `${project.title} — Live Demo Placeholder`,
                  url: 'https://demo-placeholder.cognexis.example',
                  note: project.statusNote,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-500 hover:border-blue-400 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Demo (Placeholder)</span>
            </button>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onSelectPlaceholderLink({
                  title: `${project.title} — GitHub Placeholder`,
                  url: 'https://github.com/your-username/project-repo',
                  note: project.statusNote,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-500 hover:border-blue-400 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GitHub (Placeholder)</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectPlaceholderLink }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#F5F3FF]/70 dark:bg-[#080D21] border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-blue-600 dark:text-blue-400">
            Selected Projects
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Things I&apos;ve Built
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Hands-on projects across mobile application architecture and responsive web storefronts. Links marked as placeholders can be updated directly as repositories and live previews are published.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PORTFOLIO_CONFIG.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={setActiveProject}
              onSelectPlaceholderLink={onSelectPlaceholderLink}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1126] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {activeProject.category} · {activeProject.technologies.join(' · ')}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeProject.details}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-4 text-sm text-slate-700 dark:text-slate-300">
                  {activeProject.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 rounded-lg bg-slate-100 dark:bg-slate-900/80 px-3.5 py-2.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                  {activeProject.statusNote}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
