import { motion } from 'framer-motion';
import useScrollReveal from './useScrollReveal';

const stats = [
  { value: '2025', label: 'Freelance engineering start' },
  { value: '2026', label: 'BS Software Engineering expected' },
  { value: '04', label: 'Resume focus areas' },
  { value: '02', label: 'Languages: English and Urdu' },
];

export default function StatsSection() {
  const [ref, isVisible] = useScrollReveal(0.18);

  return (
    <section ref={ref} className="relative bg-silver px-6 pb-28 text-obsidian md:px-12 md:pb-36">
      <div className="mx-auto max-w-7xl border-t border-obsidian/12">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="border-b border-obsidian/12 py-8 md:border-r md:last:border-r-0 md:py-10"
            >
              <p className="font-heading text-6xl font-black leading-none text-obsidian md:text-7xl">{stat.value}</p>
              <p className="mt-3 max-w-[10rem] font-mono text-sm text-obsidian/58">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
