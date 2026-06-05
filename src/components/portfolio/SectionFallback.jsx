import { motion } from 'framer-motion';

export default function SectionFallback() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Skeleton content */}
        <motion.div
          animate={{ opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="space-y-4"
        >
          <div className="h-12 bg-sage/10 rounded w-3/4" />
          <div className="h-40 bg-sage/10 rounded" />
          <div className="h-24 bg-sage/10 rounded" />
        </motion.div>
      </div>
    </section>
  );
}
