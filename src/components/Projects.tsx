import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects, type Project } from '../data/projects';
import type { DetailView } from '../types/detail';
import DetailDialog from './DetailDialog';
import Section from './Section';

function toDetail(project: Project): DetailView {
  return {
    title: project.title,
    summary: project.summary,
    tags: project.stack,
    links: project.links ?? [],
    sections: [
      { heading: 'Problem', body: project.problem },
      { heading: 'Approach', body: project.approach },
      { heading: 'Outcome', body: project.outcome },
    ],
  };
}

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Featured AI projects"
      intro="Systems with a defined job, a constrained set of actions, and a result you can inspect."
      tone="muted"
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="card flex h-full flex-col text-left"
          >
            <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{project.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="mt-5 self-start text-sm font-semibold text-primary hover:underline"
            >
              View project
            </button>
          </motion.article>
        ))}
      </div>

      {selected && <DetailDialog detail={toDetail(selected)} onClose={() => setSelected(null)} />}
    </Section>
  );
};

export default Projects;
