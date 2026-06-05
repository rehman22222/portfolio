import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import useScrollReveal from './useScrollReveal';

const principles = [
  'Premium visual direction without losing usability.',
  'Fast-loading sections with deferred, focused motion.',
  'Project storytelling that shows what was built and why it matters.',
  'Responsive interfaces that stay polished on mobile.',
];

export default function TestimonialsSection() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section ref={ref} className="relative overflow-hidden bg-silver px-6 py-28 text-obsidian md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="mb-5 block font-mono text-sm text-copper"
        >
          05 / Why it works
        </motion.span>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 34 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="font-heading text-5xl font-black leading-[0.92] md:text-7xl lg:text-8xl"
          >
            Good design
            <br />
            takes time.
            <br />
            This saves it.
          </motion.h2>

          <div className="space-y-4">
            {principles.map((principle, index) => (
              <motion.div
                key={principle}
                initial={{ opacity: 0, x: 24 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.18 + index * 0.08 }}
                className="flex gap-4 border-t border-obsidian/12 py-5"
              >
                <CheckCircle2 size={20} className="mt-1 shrink-0 text-copper" />
                <p className="text-lg font-medium leading-relaxed text-obsidian/72">{principle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
