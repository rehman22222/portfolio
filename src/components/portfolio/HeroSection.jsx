import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { portraitImage, resumeFile } from './portfolioAssets';

function AnimatedWord({ text }) {
  return <span className="inline-block whitespace-nowrap">{text}</span>;
}

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden bg-ion text-obsidian">
      <div className="absolute inset-0 editorial-noise opacity-[0.12]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white/30 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto min-h-[100svh] max-w-[1440px]">
        <div className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-5 pt-24 md:hidden">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-20 flex min-h-[calc(100svh-7.25rem)] max-w-[20rem] flex-col justify-start pb-8 pt-[8.25rem]"
          >
            <p className="max-w-[12.4rem] font-body text-[14px] font-semibold leading-snug text-obsidian/80">
              Software Engineering student crafting polished web, mobile, dashboard, automation, and cloud-ready products.
            </p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.46, duration: 0.58 }}
              className="mt-7 font-mono text-[11px] uppercase leading-relaxed text-obsidian/55"
            >
              Web Developer / Mobile & Cloud
            </motion.p>

            <h1 className="mt-4 overflow-hidden font-heading text-[4rem] font-black leading-[0.82] text-obsidian min-[375px]:text-[4.35rem]">
              <span className="block overflow-hidden">
                <AnimatedWord text="ABDUL" />
              </span>
              <span className="block overflow-hidden text-obsidian/80">
                <AnimatedWord text="REHMAN" />
              </span>
            </h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.62 }}
              className="mt-6 flex max-w-[18.5rem] flex-wrap items-center gap-2.5"
            >
              <a
                href={resumeFile}
                download="Abdul_Rehman_Resume.pdf"
                className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-3 font-mono text-[12px] text-silver shadow-[0_18px_44px_rgba(17,17,17,0.26)] transition-colors duration-300 hover:bg-copper"
                data-cursor-hover
                data-cursor-label="Resume"
              >
                Download resume
                <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-ion/20 px-4 py-2.5 font-mono text-[12px] text-obsidian backdrop-blur-sm transition-colors duration-300 hover:border-obsidian hover:bg-obsidian/10"
                data-cursor-hover
                data-cursor-label="Work"
              >
                View work
                <ArrowUpRight size={15} />
              </a>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center rounded-full border border-obsidian/20 bg-ion/20 px-4 py-2.5 font-mono text-[12px] text-obsidian backdrop-blur-sm transition-colors duration-300 hover:border-obsidian hover:bg-obsidian/10"
                data-cursor-hover
                data-cursor-label="Talk"
              >
                Let's talk
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 34, scale: 0.98 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute right-4 top-[7.25rem] z-30 h-36 w-36 overflow-hidden rounded-full bg-transparent min-[390px]:h-40 min-[390px]:w-40"
          >
            <img
              src={portraitImage}
              alt="Abdul Rehman"
              className="absolute left-1/2 top-[-0.75rem] h-[15.5rem] w-auto max-w-none -translate-x-1/2 object-contain min-[390px]:top-[-1rem] min-[390px]:h-[17.2rem]"
              decoding="async"
              fetchPriority="high"
              draggable="false"
            />
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-obsidian/55 via-obsidian/10 to-transparent" aria-hidden="true" />
        </div>

        <div className="hidden min-h-[100svh] flex-col px-12 pb-8 pt-32 md:flex">
          <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,0.58fr)_minmax(320px,0.42fr)] items-stretch gap-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
              className="relative z-20 flex min-w-0 max-w-none flex-col justify-center gap-24 py-10 pr-0"
            >
              <div className="grid gap-4 lg:grid-cols-[1fr_210px] lg:items-start">
                <p className="max-w-2xl break-words font-body text-2xl font-semibold leading-snug text-obsidian/80">
                  Software Engineering student and freelance developer building responsive
                  web, mobile, dashboard, automation, and cloud-ready products.
                </p>
                <div className="hidden border-l border-obsidian/20 pl-5 font-mono text-xs uppercase leading-relaxed text-obsidian/60 lg:block">
                  <p>Karachi, Pakistan</p>
                  <p className="mt-3">React / Mobile / Cloud</p>
                  <p>Freelance engineer</p>
                </div>
              </div>

              <div>
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.46, duration: 0.58 }}
                  className="mb-5 max-w-full break-words font-mono text-sm leading-relaxed text-obsidian/60"
                >
                  Software Engineer / Web Developer / Mobile & Cloud
                </motion.p>

                <h1 className="max-w-[46rem] overflow-hidden font-heading text-8xl font-black leading-[0.9] text-obsidian lg:text-9xl xl:text-[9.5rem]">
                  <span className="block overflow-hidden">
                    <AnimatedWord text="ABDUL" />
                  </span>
                  <span className="block overflow-hidden text-obsidian/80">
                    <AnimatedWord text="REHMAN" />
                  </span>
                </h1>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 1.05, duration: 0.62 }}
                  className="mt-8 flex w-full max-w-full flex-wrap items-center gap-3"
                >
                  <a
                    href={resumeFile}
                    download="Abdul_Rehman_Resume.pdf"
                    className="group inline-flex max-w-full items-center gap-3 rounded-full bg-obsidian px-5 py-3 font-mono text-sm text-silver shadow-[0_20px_52px_rgba(17,17,17,0.28)] transition-colors duration-300 hover:bg-copper lg:px-6"
                    data-cursor-hover
                    data-cursor-label="Resume"
                  >
                    Download resume
                    <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                  </a>
                  <a
                    href="#projects"
                    onClick={(event) => {
                      event.preventDefault();
                      document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex max-w-full items-center gap-3 rounded-full border border-obsidian/20 px-5 py-3 font-mono text-sm text-obsidian transition-colors duration-300 hover:border-obsidian hover:bg-obsidian/10 lg:px-6"
                    data-cursor-hover
                    data-cursor-label="Work"
                  >
                    View work
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href="#contact"
                    onClick={(event) => {
                      event.preventDefault();
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex max-w-full items-center rounded-full border border-obsidian/20 px-5 py-3 font-mono text-sm text-obsidian transition-colors duration-300 hover:border-obsidian hover:bg-obsidian/10 lg:px-6"
                    data-cursor-hover
                    data-cursor-label="Talk"
                  >
                    Let's talk
                  </a>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="relative z-10 flex min-h-[calc(100svh-10rem)] items-end justify-end self-stretch"
            >
              <div className="absolute bottom-0 right-0 h-[72%] w-[82%] rounded-t-full bg-gradient-to-t from-obsidian/40 to-transparent blur-2xl" />
              <img
                src={portraitImage}
                alt="Abdul Rehman"
                className="relative block h-[78svh] max-h-[790px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_34px_64px_rgba(0,0,0,0.34)]"
                decoding="async"
                fetchPriority="high"
                draggable="false"
              />
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 1.18, duration: 0.58 }}
            className="relative z-20 mt-4 grid gap-3 border-t border-obsidian/20 pt-4 font-mono text-xs uppercase text-obsidian/60 sm:grid-cols-3"
          >
            <span>Freelance Software Engineer</span>
            <span className="sm:text-center">REST APIs / Dashboards / Apps</span>
            <span className="sm:text-right">Remote from Karachi</span>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        onClick={(event) => {
          event.preventDefault();
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 place-items-center rounded-full border border-silver/40 bg-obsidian/20 p-3 text-silver backdrop-blur-md transition-colors hover:bg-obsidian md:grid"
        data-cursor-hover
        aria-label="Scroll to about"
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
