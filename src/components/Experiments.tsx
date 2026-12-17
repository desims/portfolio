import { experimentStatusLabel, experiments } from '../data/experiments';
import Section from './Section';

const Experiments = () => {
  return (
    <Section
      id="experiments"
      eyebrow="Lab"
      title="AI engineering experiments"
      intro="Smaller spikes and harnesses. These are where a design gets tested before it becomes a project."
      tone="muted"
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {experiments.map((experiment) => (
          <article key={experiment.id} className="card flex h-full flex-col">
            <h3 className="text-lg font-semibold">{experiment.title}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">
              {experimentStatusLabel[experiment.status]}
            </p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{experiment.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {experiment.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
            {experiment.href && (
              <a
                href={experiment.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 self-start text-sm font-semibold text-primary hover:underline"
              >
                Open write-up
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Experiments;
