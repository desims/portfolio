export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

/** Sample roles. Use organizations and results you can verify. */
export const experiences: Experience[] = [
  {
    id: 'ai-engineer',
    role: 'AI Engineer',
    organization: 'Sample company',
    period: '2024 — Present',
    summary: 'Build agentic features and the integration layer that lets them call existing product APIs safely.',
    highlights: [
      'Shipped a tool-using assistant with a fixed action list and a human handoff.',
      'Added an evaluation set for tool choice, citation, and abstention before each prompt change.',
      'Kept credentials and business rules in application code, outside the model.',
    ],
    technologies: ['Python', 'TypeScript', 'Tool calling', 'RAG', 'Evaluation'],
  },
  {
    id: 'software-engineer',
    role: 'Software Engineer',
    organization: 'Sample company',
    period: '2021 — 2024',
    summary: 'Built and integrated services that later became the systems AI features had to call.',
    highlights: [
      'Designed APIs used by internal tools, with validation, auth, and an audit trail.',
      'Connected two operational systems through a queue so retries did not double-apply changes.',
      'Documented failure modes with the team that owned the downstream workflow.',
    ],
    technologies: ['TypeScript', 'Python', 'REST', 'SQL', 'Queues'],
  },
];
