import { useState } from 'react';
import { motion } from 'framer-motion';
import { caseStudies, type CaseStudy } from '../data/caseStudies';
import type { DetailView } from '../types/detail';
import DetailDialog from './DetailDialog';
import Section from './Section';

function toDetail(study: CaseStudy): DetailView {
  return {
    title: study.title,
    summary: study.summary,
    tags: study.stack,
    links: study.links ?? [],
    sections: [
      { heading: 'Context', body: study.context },
      { heading: 'Architecture', body: study.architecture },
      { heading: 'Decisions', body: study.decisions },
      { heading: 'Outcome', body: study.outcome },
    ],
  };
}

const CaseStudies = () => {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <Section
      id="case-studies"
      eyebrow="Writing"
      title="Technical case studies"
      intro="Context, architecture, and the decisions that shaped the system."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {caseStudies.map((study, index) => (
          <motion.article
            key={study.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="card flex h-full flex-col"
          >
            <h3 className="text-xl font-semibold tracking-tight">{study.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{study.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
              {study.decisions.slice(0, 2).map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSelected(study)}
              className="mt-5 self-start text-sm font-semibold text-primary hover:underline"
            >
              Read the case study
            </button>
          </motion.article>
        ))}
      </div>

      {selected && <DetailDialog detail={toDetail(selected)} onClose={() => setSelected(null)} />}
    </Section>
  );
};

export default CaseStudies;
