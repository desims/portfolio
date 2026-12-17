export type ExperimentStatus = 'spike' | 'in-progress' | 'shipped';

export interface Experiment {
  id: string;
  title: string;
  summary: string;
  status: ExperimentStatus;
  stack: string[];
  href?: string;
}

export const experimentStatusLabel: Record<ExperimentStatus, string> = {
  spike: 'Spike',
  'in-progress': 'In progress',
  shipped: 'Shipped',
};

/** Smaller builds. Link `href` when there is a repo or write-up. */
export const experiments: Experiment[] = [
  {
    id: 'tool-eval',
    title: 'Sample: tool-call eval harness',
    summary: 'A small runner that replays fixed tasks and scores whether the agent picked the expected tool and arguments.',
    status: 'spike',
    stack: ['Python', 'Fixtures', 'JSON diff'],
  },
  {
    id: 'constrained-browser',
    title: 'Sample: constrained browser agent',
    summary: 'A spike that allows a model to open pages and extract text, and blocks form submission and file download.',
    status: 'in-progress',
    stack: ['TypeScript', 'Browser tools', 'Allowlist'],
  },
  {
    id: 'citation-check',
    title: 'Sample: citation checker',
    summary: 'A check that fails an answer when a cited passage id is missing from the retrieved set.',
    status: 'shipped',
    stack: ['TypeScript', 'RAG', 'Tests'],
  },
];
