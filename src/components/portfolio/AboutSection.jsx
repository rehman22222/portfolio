import { motion } from 'framer-motion';
import { Cpu, Database, Globe2, Smartphone } from 'lucide-react';
import useScrollReveal from './useScrollReveal';

const focusAreas = [
  { icon: Globe2, label: 'Product UI development', detail: 'Responsive web interfaces shaped from real requirements and client needs.' },
  { icon: Smartphone, label: 'Mobile app workflows', detail: 'React Native and Expo flows for events, QR check-ins, feedback, and APIs.' },
  { icon: Cpu, label: 'Automation workflows', detail: 'Python, scraping, reporting, and practical data-processing concepts.' },
  { icon: Database, label: 'Cloud-ready deployment', detail: 'Vercel, Netlify, and AWS practice across EC2, IAM, VPC, RDS, and handoff.' },
];

const expertise = [
  'Clean UI thinking',
  'API integration',
  'Dashboard experiences',
  'React Native flows',
  'SRS documentation',
  'UML diagrams',
  'Client communication',
  'Deadline focused',
];

export default function AboutSection() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-silver px-6 py-28 text-obsidian md:px-12 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="mb-5 block font-mono text-sm text-copper"
          >
            01 / About
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 34 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
            className="font-heading text-5xl font-black leading-[0.92] md:text-7xl lg:text-8xl"
          >
            Building
            <br />
            work that
            <br />
            feels alive.
          </motion.h2>
        </div>

        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="space-y-5 border-l border-obsidian/16 pl-5 text-lg leading-relaxed text-obsidian/72 md:text-xl"
          >
            <p>
              I am Abdul Rehman, a software engineer focused on polished web products,
              mobile workflows, dashboards, automation tools, and cloud-ready delivery.
            </p>
            <p>
              I am studying BS Software Engineering at Iqra University and working as a
              freelance developer, turning practical requirements into refined interfaces,
              functional workflows, live deployments, and presentation-ready documentation.
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {focusAreas.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 22 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.24 + index * 0.08 }}
                className="group border-t border-obsidian/12 py-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <item.icon size={22} className="text-copper" />
                  <span className="font-mono text-sm text-obsidian/38">0{index + 1}</span>
                </div>
                <h3 className="font-heading text-2xl font-black leading-tight">{item.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-obsidian/58">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.42 }}
        className="mx-auto mt-20 max-w-7xl border-y border-obsidian/12 py-6"
      >
        <div className="grid gap-0 md:grid-cols-4">
          {expertise.map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between border-b border-obsidian/10 py-4 font-mono text-sm text-obsidian/68 md:border-b-0 md:border-r md:px-5 md:last:border-r-0"
            >
              <span>{item}</span>
              <span className="text-copper">{String(index + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
