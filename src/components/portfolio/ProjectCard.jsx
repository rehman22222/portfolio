import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      className="group relative overflow-hidden border border-sage/10 bg-charcoal/20 backdrop-blur-sm hover:border-sage/25 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor-hover
    >
      {/* Image container */}
      <div className="relative h-56 md:h-64 overflow-hidden bg-obsidian">
        <motion.img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.15 : 1 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
        <div className={`absolute inset-0 bg-obsidian/60 transition-opacity duration-500 ${isHovered ? 'opacity-80' : 'opacity-40'}`} />
        
        {/* Category badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="font-mono text-[10px] tracking-widest uppercase px-3 py-1 bg-sage/20 backdrop-blur-md text-sage border border-sage/20">
            {project.category}
          </span>
        </div>

        {/* Hover overlay content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 flex items-end p-6 z-10"
        >
          <div className="w-full">
            <div className="flex flex-wrap gap-2 mb-3">
              {project.stack.map((tech) => (
                <span key={tech} className="font-mono text-[10px] text-sage/80 border border-sage/20 px-2 py-0.5">
                  {tech}
                </span>
              ))}
            </div>
            <p className="font-body text-silver-muted/80 text-sm leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom info */}
      <div className="p-5 flex items-center justify-between">
        <div>
          <h3 className="font-body text-silver font-semibold text-base group-hover:text-sage transition-colors duration-300">
            {project.title}
          </h3>
          <p className="font-mono text-[11px] text-silver-muted/40 mt-1">{project.year}</p>
        </div>
        <div className="flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-sage/10 hover:border-sage/30 hover:bg-sage/10 transition-all duration-300"
              data-cursor-hover
            >
              <Github size={14} className="text-silver-muted/60" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-sage/10 hover:border-sage/30 hover:bg-sage/10 transition-all duration-300"
              data-cursor-hover
            >
              <ArrowUpRight size={14} className="text-silver-muted/60" />
            </a>
          )}
        </div>
      </div>

      {/* Bottom line animation */}
      <div className="absolute bottom-0 left-0 w-0 h-px bg-sage group-hover:w-full transition-all duration-700" />
    </motion.div>
  );
}
