import { useState } from 'react';
import { skillGroups } from '../data/skills';
import Section from './Section';

const Skills = () => {
  const [selected, setSelected] = useState<string>('all');
  const visible = selected === 'all' ? skillGroups : skillGroups.filter((group) => group.id === selected);

  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="Technical skills"
      intro="Grouped by the kind of work, so the list stays tied to how the systems are built."
    >
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setSelected('all')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            selected === 'all'
              ? 'bg-primary text-white'
              : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:ring-primary dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700'
          }`}
          aria-pressed={selected === 'all'}
        >
          All
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setSelected(group.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selected === group.id
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:ring-primary dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700'
            }`}
            aria-pressed={selected === group.id}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((group) => (
          <article key={group.id} className="card">
            <h3 className="text-lg font-semibold">{group.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
