import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: 'default' | 'muted';
  children: ReactNode;
}

const tones = {
  default: 'bg-white dark:bg-gray-900',
  muted: 'bg-gray-50 dark:bg-gray-800',
};

const Section = ({ id, eyebrow, title, intro, tone = 'default', children }: SectionProps) => {
  return (
    <section id={id} className={`section-padding ${tones[tone]}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="section-title">{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;
