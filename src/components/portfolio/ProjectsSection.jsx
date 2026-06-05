import { useState } from 'react';
import { motion } from 'framer-motion';
import useScrollReveal from './useScrollReveal';
import ProjectShowcase from './ProjectShowcase';
import { categories } from './projectsData';

export default function ProjectsSection() {
  const [ref, isVisible] = useScrollReveal(0.05);
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <section ref={ref} className="relative overflow-hidden bg-obsidian pt-20 text-silver md:pt-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-silver/20 to-transparent" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4 block font-mono text-xs uppercase text-ion/70"
        >
          02 / Work
        </motion.span>

        <div className="grid gap-8 lg:grid-cols-[0.86fr_0.64fr] lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="font-heading text-4xl font-black leading-[0.95] text-silver sm:text-5xl md:text-7xl lg:text-8xl"
          >
            Selected
            <br />
            <span className="text-ion">Work</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="max-w-xl border-l border-silver/10 pl-4 font-body text-sm leading-relaxed text-silver/60 sm:text-base md:pl-5 md:text-lg"
          >
            A cleaner project showcase for live products, dashboards, AI workflows,
            and deployment-ready interface work.
          </motion.p>
        </div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="no-scrollbar mb-8 mt-8 flex snap-x flex-nowrap gap-2 overflow-x-auto pb-2 md:mb-12 md:mt-10 md:flex-wrap md:overflow-visible md:pb-0"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`snap-start whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? 'border-ion bg-ion text-obsidian'
                  : 'border-silver/10 text-silver/50 hover:border-ion/60 hover:text-silver'
              }`}
              data-cursor-hover
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
      >
        <ProjectShowcase activeCategory={activeCategory} />
      </motion.div>
    </section>
  );
}
