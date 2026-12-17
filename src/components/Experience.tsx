import { motion } from 'framer-motion';
import { experiences } from '../data/experiences';
import Section from './Section';

const Experience = () => {
  return (
    <Section
      id="experience"
      eyebrow="Career"
      title="Professional experience"
      intro="Roles, the systems involved, and the outcomes worth keeping."
      tone="muted"
    >
      <ol className="relative mx-auto max-w-3xl space-y-8 border-l border-primary/30">
        {experiences.map((experience, index) => (
          <motion.li
            key={experience.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="relative ml-8"
          >
            <span className="absolute -left-[2.4rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-white dark:bg-gray-800" />
            <article className="card">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold">{experience.role}</h3>
                <p className="text-sm font-medium text-primary">{experience.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">{experience.organization}</p>
              <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{experience.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <li key={technology} className="chip">
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
