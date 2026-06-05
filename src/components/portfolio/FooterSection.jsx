import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="relative border-t border-silver/10 bg-obsidian px-6 py-10 text-silver md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-sm text-silver/42">
          2026 / Abdul Rehman portfolio
        </p>
        <motion.a
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          whileHover={{ y: -2 }}
          className="inline-flex items-center gap-2 font-mono text-sm text-ion transition-colors hover:text-silver"
          data-cursor-hover
        >
          Back to top
          <ArrowUp size={15} />
        </motion.a>
      </div>
    </footer>
  );
}
