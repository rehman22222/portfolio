import { motion } from 'framer-motion';
import useScrollReveal from './useScrollReveal';

const groups = [
  {
    title: 'Frontend',
    tools: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript', 'HTML5 and CSS3'],
  },
  {
    title: 'Mobile',
    tools: ['React Native', 'Expo CLI', 'AsyncStorage', 'API flows'],
  },
  {
    title: 'Backend & Data',
    tools: ['REST APIs', 'Node.js', 'MongoDB', 'Python', 'Power BI', 'Automation'],
  },
  {
    title: 'Cloud & AI',
    tools: ['AWS EC2', 'IAM', 'VPC', 'RDS', 'Vercel', 'Netlify', 'Deep Learning', 'Computer Vision'],
  },
  {
    title: 'Workflow',
    tools: ['Git', 'GitHub', 'Postman', 'Figma', 'VS Code', 'UML', 'SRS Documentation'],
  },
];

export default function SkillsSection() {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section ref={ref} className="relative overflow-hidden bg-obsidian px-6 py-28 text-silver md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="mb-5 block font-mono text-sm text-ion"
        >
          04 / Technical skills
        </motion.span>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 34 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="font-heading text-5xl font-black leading-[0.92] md:text-7xl lg:text-8xl"
          >
            Resume
            <br />
            toolkit for
            <br />
            real builds.
          </motion.h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {groups.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 26 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.14 + index * 0.08 }}
                className="border-t border-silver/16 py-6"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-heading text-3xl font-black">{group.title}</h3>
                  <span className="font-mono text-sm text-ion">0{index + 1}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-silver/14 px-3 py-1.5 font-mono text-xs text-silver/68">
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
