import { memo, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { projects as allProjects } from './projectsData';

const pad = (value) => String(value).padStart(2, '0');

const transition = {
  duration: 0.58,
  ease: [0.76, 0, 0.24, 1],
};

const ProjectFallbackVisual = memo(function ProjectFallbackVisual({ project }) {
  const accent = project.accent || '#ffbc95';
  const initials = project.title
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();

  return (
    <div
      className="grid h-full min-h-[260px] place-items-center overflow-hidden bg-obsidian md:min-h-[460px]"
      style={{
        background: `linear-gradient(135deg, ${accent}24 0%, rgba(250,246,239,0.08) 36%, rgba(17,17,17,0.98) 100%)`,
      }}
    >
      <div className="text-center">
        <div
          className="mx-auto grid h-24 w-24 place-items-center rounded-sm border font-heading text-4xl font-black text-silver md:h-32 md:w-32 md:text-5xl"
          style={{ borderColor: `${accent}66` }}
        >
          {initials}
        </div>
        <p className="mt-5 font-mono text-[10px] uppercase text-silver/50">
          {project.status || project.category}
        </p>
      </div>
    </div>
  );
});

function BrowserFrame({ project }) {
  const media = useMemo(() => {
    const slides = [];
    if (project.image) {
      slides.push({
        src: project.image,
        alt: `${project.title} cover`,
        type: 'cover',
      });
    }

    (project.screenshots || []).forEach((src, index) => {
      slides.push({
        src,
        alt: `${project.title} screenshot ${index + 1}`,
        type: 'screenshot',
      });
    });

    return slides;
  }, [project]);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const mediaIndex = Math.min(activeMediaIndex, Math.max(media.length - 1, 0));
  const activeMedia = media[mediaIndex];
  const hasGallery = media.length > 1;

  useEffect(() => {
    setActiveMediaIndex(0);
  }, [project.id]);

  const showMedia = (index) => {
    if (!media.length) return;
    const next = ((index % media.length) + media.length) % media.length;
    setActiveMediaIndex(next);
  };
  const coverFit = project.imageFit || 'contain';
  const cropCover = activeMedia?.type === 'cover' && coverFit === 'cover';

  return (
    <div className="project-browser-frame group relative w-full min-w-0 overflow-hidden rounded-lg border border-silver/10 bg-[#151515] shadow-[0_22px_60px_rgba(0,0,0,0.32)] md:shadow-[0_34px_90px_rgba(0,0,0,0.34)]">
      <div className="flex h-8 items-center gap-1.5 border-b border-silver/10 bg-[#0f0f0f] px-3 md:h-10 md:gap-2 md:px-4">
        <span className="h-2 w-2 rounded-full bg-ion md:h-2.5 md:w-2.5" />
        <span className="h-2 w-2 rounded-full bg-ember md:h-2.5 md:w-2.5" />
        <span className="h-2 w-2 rounded-full bg-copper md:h-2.5 md:w-2.5" />
        <span className="ml-2 h-3 flex-1 rounded-full border border-silver/10 bg-silver/5 md:ml-3 md:h-4" />
      </div>

      <div className="relative aspect-[16/11] overflow-hidden bg-obsidian sm:aspect-[16/10]">
        {activeMedia ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeMedia.src}
              src={activeMedia.src}
              alt={activeMedia.alt}
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.28 }}
              className={`h-full w-full ${
                activeMedia.type === 'cover' && cropCover
                  ? 'object-cover object-top transition duration-700 group-hover:scale-[1.025]'
                  : 'object-contain'
              }`}
              loading={activeMedia.type === 'cover' ? 'eager' : 'lazy'}
              decoding="async"
            />
          </AnimatePresence>
        ) : (
          <ProjectFallbackVisual project={project} />
        )}
        {hasGallery && (
          <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 items-center justify-between md:inset-x-3">
            <button
              type="button"
              onClick={() => showMedia(mediaIndex - 1)}
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full border border-silver/15 bg-obsidian/72 text-silver backdrop-blur-md transition-colors hover:border-ion hover:text-ion md:h-10 md:w-10"
              aria-label="Previous screenshot"
              data-cursor-hover
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => showMedia(mediaIndex + 1)}
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full border border-silver/15 bg-obsidian/72 text-silver backdrop-blur-md transition-colors hover:border-ion hover:text-ion md:h-10 md:w-10"
              aria-label="Next screenshot"
              data-cursor-hover
            >
              <ArrowRight size={16} />
            </button>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
      </div>

      {hasGallery && (
        <div className="no-scrollbar flex h-[64px] gap-2 overflow-x-auto border-t border-silver/10 bg-[#0f0f0f] px-2.5 py-2 md:h-[74px] md:px-3">
          {media.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              onClick={() => showMedia(index)}
              className={`h-12 w-20 shrink-0 overflow-hidden rounded-sm border bg-obsidian transition-colors md:h-14 md:w-24 ${
                index === mediaIndex ? 'border-ion' : 'border-silver/10 hover:border-silver/40'
              }`}
              aria-label={`Show ${item.alt}`}
              data-cursor-hover
            >
              <img
                src={item.src}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectControls({ projects, activeIndex, onSlide }) {
  if (projects.length <= 1) return null;

  return (
    <div className="flex flex-col gap-4 border-t border-silver/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:gap-5 md:px-8 md:py-5">
      <div className="flex items-center justify-between gap-3 sm:justify-start">
        <button
          type="button"
          onClick={() => onSlide(activeIndex - 1)}
          className="grid h-10 w-10 place-items-center rounded-full border border-silver/20 text-silver transition-colors duration-300 hover:border-ion hover:bg-ion hover:text-obsidian md:h-11 md:w-11"
          aria-label="Previous project"
          data-cursor-hover
        >
          <ArrowLeft size={17} />
        </button>
        <button
          type="button"
          onClick={() => onSlide(activeIndex + 1)}
          className="grid h-10 w-10 place-items-center rounded-full border border-silver/20 text-silver transition-colors duration-300 hover:border-ion hover:bg-ion hover:text-obsidian md:h-11 md:w-11"
          aria-label="Next project"
          data-cursor-hover
        >
          <ArrowRight size={17} />
        </button>
      </div>

      <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1 sm:justify-end sm:pb-0">
        {projects.map((project, index) => (
          <button
            key={`${project.id}-dot`}
            type="button"
            onClick={() => onSlide(index)}
            className={`h-2 shrink-0 rounded-full transition-all duration-500 ${
              index === activeIndex ? 'w-12 bg-ion' : 'w-2 bg-silver/20 hover:bg-silver/60'
            }`}
            aria-label={`Show ${project.title}`}
            data-cursor-hover
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectShowcase({ activeCategory = 'All' }) {
  const prefersReducedMotion = useReducedMotion();
  const projects = useMemo(
    () => (activeCategory === 'All' ? allProjects : allProjects.filter((project) => project.category === activeCategory)),
    [activeCategory]
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[Math.min(activeIndex, Math.max(projects.length - 1, 0))];

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  const goToSlide = (index) => {
    if (!projects.length) return;
    const next = ((index % projects.length) + projects.length) % projects.length;
    setActiveIndex(next);
  };

  if (!activeProject) return null;

  return (
    <div className="relative mx-auto max-w-7xl px-4 pb-16 md:px-12 md:pb-24">
      <div className="overflow-hidden rounded-lg border border-silver/10 bg-[#111111] shadow-[0_36px_120px_rgba(0,0,0,0.28)]">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26, filter: 'blur(8px)' }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -18, filter: 'blur(8px)' }}
            transition={transition}
            className="grid lg:min-h-[660px] lg:grid-cols-[0.72fr_1.28fr]"
            aria-live="polite"
          >
            <div className="order-2 flex flex-col justify-between border-t border-silver/10 p-5 sm:p-6 md:p-8 lg:order-1 lg:border-r lg:border-t-0 lg:p-10">
              <div>
                <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase text-silver/50 md:mb-8 md:gap-4 md:text-[11px]">
                  <span>{pad(activeIndex + 1)} / {pad(projects.length)}</span>
                  <span className="h-px w-8 bg-silver/20 md:w-12" />
                  <span className="text-ion">{activeProject.status || activeProject.category}</span>
                </div>

                <p className="mb-3 font-mono text-[11px] uppercase text-silver/40 md:mb-4 md:text-xs">
                  {activeProject.category}
                </p>
                <h3 className="max-w-xl font-heading text-3xl font-black leading-[0.96] text-silver sm:text-5xl md:text-6xl">
                  {activeProject.title}
                </h3>
                <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-silver/70 sm:text-base md:mt-6 md:text-lg">
                  {activeProject.description}
                </p>
              </div>

              <div className="mt-6 md:mt-10">
                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-silver/10 bg-silver/5 px-2.5 py-1.5 font-mono text-[9px] uppercase text-silver/60 md:px-3 md:text-[10px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
                  {activeProject.live && (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-ion px-4 py-2.5 font-mono text-xs text-obsidian transition-colors duration-300 hover:bg-silver md:px-5 md:py-3 md:text-sm"
                      data-cursor-hover
                    >
                      View live
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {activeProject.download && (
                    <a
                      href={activeProject.download.href}
                      download={activeProject.download.filename}
                      className="inline-flex items-center gap-3 rounded-full border border-ion/35 bg-ion/10 px-4 py-2.5 font-mono text-xs text-ion transition-colors duration-300 hover:bg-ion hover:text-obsidian md:px-5 md:py-3 md:text-sm"
                      data-cursor-hover
                    >
                      {activeProject.download.label}
                      <Download size={16} />
                    </a>
                  )}
                  {!activeProject.live && !activeProject.download && (
                    <span className="inline-flex rounded-full border border-ion/30 bg-ion/10 px-4 py-2.5 font-mono text-xs text-ion md:px-5 md:py-3 md:text-sm">
                      Case study
                    </span>
                  )}
                  <span className="font-mono text-xs uppercase text-silver/40">{activeProject.year}</span>
                </div>
              </div>
            </div>

            <div className="order-1 flex min-w-0 items-center p-3 sm:p-4 md:p-6 lg:order-2 lg:p-8">
              <BrowserFrame project={activeProject} />
            </div>
          </motion.article>
        </AnimatePresence>

        <ProjectControls projects={projects} activeIndex={activeIndex} onSlide={goToSlide} />
      </div>
    </div>
  );
}
