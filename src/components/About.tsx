import { motion } from 'framer-motion';
import { about } from '../data/about';
import Section from './Section';

const About = () => {
  return (
    <Section id="about" eyebrow="Profile" title="About" intro={about.intro}>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="space-y-4 text-base leading-relaxed text-gray-700 dark:text-gray-300">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="grid gap-4">
          {about.principles.map((principle, index) => (
            <motion.li
              key={principle.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="card"
            >
              <h3 className="text-lg font-semibold">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{principle.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default About;
