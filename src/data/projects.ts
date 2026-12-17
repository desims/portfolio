import type { DetailLink } from '../types/detail';

export interface Project {
  id: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  links?: DetailLink[];
}

/** Sample projects. Replace this array with work you can talk through. */
export const projects: Project[] = [
  {
    id: 'support-agent',
    title: 'Sample: tool-using support agent',
    summary: 'An agent that answers internal support questions by calling a fixed set of tools, then hands off when it is unsure.',
    problem:
      'Support staff repeated the same lookups across tickets, account tools, and a knowledge base. A single chat box with no tool limits would have been able to invent account state.',
    approach:
      'The agent plans inside a short loop, calls only approved tools, and must quote the tool result it used. Low-confidence cases return a structured handoff instead of a guess.',
    outcome:
      'The sample outcome to record here is a measured drop in lookup time, plus a log of every tool call for review.',
    stack: ['Python', 'Tool calling', 'Structured output', 'Evaluation set'],
  },
  {
    id: 'docs-assistant',
    title: 'Sample: cited document assistant',
    summary: 'Retrieval over internal documents that answers only when it can point at a source passage.',
    problem:
      'Teams needed answers from policy and runbooks, but uncited summaries were not safe to follow during an incident.',
    approach:
      'Chunking keeps section titles, retrieval returns passages with ids, and the model is instructed to abstain when the passages do not cover the question.',
    outcome:
      'Replace this with the coverage of your eval set: correct citations, abstentions, and the failures you still see.',
    stack: ['TypeScript', 'RAG', 'Embeddings', 'Citation checks'],
  },
  {
    id: 'workflow-bridge',
    title: 'Sample: workflow bridge',
    summary: 'A service that turns a model decision into a validated call against an existing business API.',
    problem:
      'The product already had an API for the operation. The missing piece was a controlled way for a model to request that operation without bypassing auth or validation.',
    approach:
      'The model emits a typed action. Application code checks the schema, the user, and the business rule, then performs the API call. The model never holds credentials.',
    outcome:
      'Replace this with what shipped: which actions are allowed, how failures surface, and how operators audit them.',
    stack: ['TypeScript', 'JSON schema', 'REST', 'Audit log'],
  },
];
