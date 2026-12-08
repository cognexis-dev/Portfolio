import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Eye, FolderGit2, Layers, X } from 'lucide-react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    y: direction >= 0 ? '100%' : '-100%',
    scale: 0.95,
    opacity: 0.35,
  }),
  center: {
    y: 0,
    scale: 1,
    opacity: 1,
  },
  exit: (direction: number) => ({
    y: direction >= 0 ? '-24%' : '24%',
    scale: 0.93,
    opacity: 0,
  }),
};

function ProjectCard({
  project,
  index,
  onOpenDetails,
  onSelectPlaceholderLink,
}: {
  project: ProjectItem;
  index: number;
  onOpenDetails: (project: ProjectItem) => void;
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);
  const [[slideIndex, direction], setSlide] = useState<[number, number]>([0, 1]);

  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const hasGallery = images.length > 1;
  const activeSrc = images[slideIndex] ?? project.image;
  const isContain = project.imageFit === 'contain';

  const paginate = (newDirection: number) => {
    setImgError(false);
    setSlide(([prev]) => [
      (prev + newDirection + images.length) % images.length,
      newDirection,
    ]);
  };

  const jumpToSlide = (targetIdx: number) => {
    setImgError(false);
    setSlide(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!hasGallery) return;
    if (info.offset.x < -45 || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      paginate(-1);
    }
  };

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
      initial={{ opacity: 0, y: 54, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B1126] shadow-md shadow-slate-900/5 dark:shadow-black/30 hover:-translate-y-1 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/10 dark:hover:shadow-blue-950/40"
    >
      {/* Thumbnail Area with Swipe-Up Carousel */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#070B1E] via-[#0E1538] to-[#17123B] select-none">
        {!imgError ? (
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={`${project.id}-${slideIndex}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                y: { type: 'spring', stiffness: 310, damping: 30 },
                scale: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.25 },
              }}
              drag={hasGallery ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              className={`absolute inset-0 flex items-center justify-center ${
                hasGallery ? 'cursor-grab active:cursor-grabbing' : ''
              } ${isContain ? 'p-3 pb-10' : ''}`}
            >
              <img
                src={activeSrc}
                alt={`${project.imageAlt}${hasGallery ? ` (${slideIndex + 1} of ${images.length})` : ''}`}
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setImgError(true)}
                className={
                  isContain
                    ? 'h-full w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/10'
                    : 'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'
                }
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <Layers className="h-10 w-10 text-blue-400" />
            <span className="mt-3 font-display text-base font-semibold text-white">
              {project.title}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"
        />

        {hasGallery && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                paginate(-1);
              }}
              aria-label="Previous project screenshot"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white opacity-90 hover:bg-slate-950/95 transition-all cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                paginate(1);
              }}
              aria-label="Next project screenshot"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white opacity-90 hover:bg-slate-950/95 transition-all cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-2 text-xs text-slate-200">
          <span className="font-medium">{project.category}</span>
          <div className="pointer-events-auto flex items-center gap-2.5">
            {hasGallery && (
              <div className="flex items-center gap-1.5" aria-label="Screenshot selector">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View screenshot ${idx + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      jumpToSlide(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            )}
            <span className="font-mono text-slate-200 tabular-nums">
              {hasGallery ? `${slideIndex + 1} / ${images.length}` : project.visualLabel || 'Concept Visual'}
            </span>
          </div>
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
  const [[modalImageIndex, modalDirection], setModalSlide] = useState<[number, number]>([0, 1]);

  const openModal = (project: ProjectItem) => {
    setModalSlide([0, 1]);
    setActiveProject(project);
  };

  const modalImages = activeProject
    ? activeProject.gallery && activeProject.gallery.length > 0
      ? activeProject.gallery
      : [activeProject.image]
    : [];

  const paginateModal = (newDirection: number) => {
    if (modalImages.length <= 1) return;
    setModalSlide(([prev]) => [
      (prev + newDirection + modalImages.length) % modalImages.length,
      newDirection,
    ]);
  };

  const jumpModal = (targetIdx: number) => {
    setModalSlide(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  const handleModalDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (modalImages.length <= 1) return;
    if (info.offset.x < -45 || info.velocity.x < -300) {
      paginateModal(1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      paginateModal(-1);
    }
  };

  useEffect(() => {
    if (!activeProject) return;
    const len = modalImages.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        return;
      }
      if (len <= 1) return;
      if (e.key === 'ArrowRight') {
        setModalSlide(([prev]) => [(prev + 1) % len, 1]);
      } else if (e.key === 'ArrowLeft') {
        setModalSlide(([prev]) => [(prev - 1 + len) % len, -1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, modalImages.length]);

  const modalIsContain = activeProject?.imageFit === 'contain';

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
            Hands-on projects across responsive web storefronts and Android applications. Swipe or click through screenshots on each project card, or open full details.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PORTFOLIO_CONFIG.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={openModal}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1126] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#070B1E] via-[#0E1538] to-[#17123B] select-none">
                <AnimatePresence initial={false} custom={modalDirection} mode="popLayout">
                  <motion.div
                    key={`${activeProject.id}-modal-${modalImageIndex}`}
                    custom={modalDirection}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      y: { type: 'spring', stiffness: 310, damping: 30 },
                      scale: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.25 },
                    }}
                    drag={modalImages.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={handleModalDragEnd}
                    className={`absolute inset-0 flex items-center justify-center ${
                      modalImages.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                    } ${modalIsContain ? 'p-4' : ''}`}
                  >
                    <img
                      src={modalImages[modalImageIndex] ?? activeProject.image}
                      alt={activeProject.imageAlt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className={
                        modalIsContain
                          ? 'h-full w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/15'
                          : 'h-full w-full object-cover object-top'
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                {modalImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => paginateModal(-1)}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => paginateModal(1)}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {modalImages.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D21] p-3">
                  {modalImages.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => jumpModal(idx)}
                      aria-label={`Select screenshot ${idx + 1}`}
                      className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 bg-slate-900 transition-all cursor-pointer ${
                        idx === modalImageIndex
                          ? 'border-blue-600 dark:border-blue-400 opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${activeProject.title} preview ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className={
                          modalIsContain
                            ? 'h-full w-full object-contain'
                            : 'h-full w-full object-cover object-top'
                        }
                      />
                    </button>
                  ))}
                </div>
              )}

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

                {activeProject.githubUrl && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>View GitHub Repository</span>
                    </a>
                  </div>
                )}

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
