import { motion } from 'framer-motion';
import useScrollReveal from './useScrollReveal';

const records = [
  {
    period: '2025 - Present',
    title: 'Freelance Software Engineer',
    detail: 'Self-employed in Karachi and remote, designing responsive websites, dashboard interfaces, and mobile application workflows with clean structure and usability.',
    tags: ['React', 'Dashboards', 'Mobile Workflows'],
  },
  {
    period: 'Product delivery',
    title: 'APIs, messaging, and analytics',
    detail: 'Integrated REST APIs, QR and event processes, messaging functionality, analytics views, and deployment pipelines for real product use cases.',
    tags: ['REST APIs', 'QR Flows', 'Analytics'],
  },
  {
    period: 'Automation',
    title: 'Data processing concepts',
    detail: 'Developed Python, scraping, structured reporting, and data extraction concepts for healthcare, utility, and workflow-oriented projects.',
    tags: ['Python', 'Scraping', 'Reporting'],
  },
  {
    period: 'Documentation',
    title: 'Technical reports and architecture',
    detail: 'Produced professional SRS documentation, UML diagrams, architecture notes, and presentation-ready reports for software engineering work.',
    tags: ['SRS', 'UML', 'Architecture'],
  },
];

export default function ExperienceSection() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section ref={ref} className="relative overflow-hidden bg-silver px-6 py-28 text-obsidian md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="mb-5 block font-mono text-sm text-copper"
        >
          03 / Experience
        </motion.span>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 34 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="font-heading text-5xl font-black leading-[0.92] md:text-7xl lg:text-8xl"
          >
            Freelance
            <br />
            work from
            <br />
            brief to build.
          </motion.h2>

          <div className="border-t border-obsidian/14">
            {records.map((record, index) => (
              <motion.article
                key={record.title}
                initial={{ opacity: 0, y: 26 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.16 + index * 0.08 }}
                className="grid gap-5 border-b border-obsidian/12 py-7 md:grid-cols-[110px_1fr]"
              >
                <p className="font-mono text-sm text-copper">{record.period}</p>
                <div>
                  <h3 className="font-heading text-3xl font-black leading-tight">{record.title}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-obsidian/64">{record.detail}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {record.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-obsidian/14 px-3 py-1 font-mono text-xs text-obsidian/58">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
