export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'agents',
    label: 'Agentic systems',
    skills: [
      'Tool calling',
      'Multi-step orchestration',
      'Human-in-the-loop',
      'Structured actions',
      'Tracing',
    ],
  },
  {
    id: 'models',
    label: 'Models and evaluation',
    skills: ['Prompt design', 'RAG', 'Embeddings', 'Eval sets', 'Abstention'],
  },
  {
    id: 'integration',
    label: 'Systems integration',
    skills: ['REST APIs', 'Webhooks', 'Queues', 'Auth boundaries', 'Schema validation'],
  },
  {
    id: 'languages',
    label: 'Languages',
    skills: ['TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'platforms',
    label: 'Platforms',
    skills: ['Docker', 'GitHub Actions', 'Linux', 'Observability'],
  },
];
