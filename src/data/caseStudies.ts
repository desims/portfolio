import type { DetailLink } from '../types/detail';

export interface CaseStudy {
  id: string;
  title: string;
  summary: string;
  context: string;
  architecture: string;
  decisions: string[];
  outcome: string;
  stack: string[];
  links?: DetailLink[];
}

/** Longer write-ups. Keep one study per system you can defend. */
export const caseStudies: CaseStudy[] = [
  {
    id: 'handoff-agent',
    title: 'Sample: agent with a human handoff',
    summary: 'How a support workflow kept a model in the loop without letting it close cases it could not verify.',
    context:
      'The team wanted faster first responses. Agents were already working in a ticket system, and customers could tell when an answer invented a policy exception.',
    architecture:
      'A router classifies the ticket, a retrieval step loads policy passages, and a tool-using agent may call read-only account tools. A separate policy layer decides whether the draft is sent, edited by a person, or escalated. Every step writes a trace.',
    decisions: [
      'Read-only tools in the first release, so the model cannot change account state.',
      'Abstain and escalate when retrieved passages disagree or the tool result is empty.',
      'Evaluate on a frozen set of tickets before widening the tool list.',
    ],
    outcome:
      'Replace this with the release result: what share of tickets were drafted, what share were escalated, and which error type you removed next.',
    stack: ['Orchestration', 'Retrieval', 'Policy checks', 'Tracing'],
  },
  {
    id: 'system-integration',
    title: 'Sample: connecting a model to an existing platform',
    summary: 'An integration design that keeps credentials, retries, and business rules in application code.',
    context:
      'A product team wanted natural-language actions on top of a platform that already exposed a stable API, its own users, and its own audit requirements.',
    architecture:
      'The interface collects a request and shows a proposed action. The model returns a schema-constrained action, not a free-form API call. A worker validates the action, uses the platform credentials, retries idempotent failures, and stores the request and response.',
    decisions: [
      'The model proposes an action. The platform performs it.',
      'Idempotency keys live in the worker, not in the prompt.',
      'Operators can replay a failed action from the audit record without calling the model again.',
    ],
    outcome:
      'Replace this with the operational result: which actions launched, how failures were recovered, and what you refused to automate.',
    stack: ['JSON schema', 'Worker queue', 'REST', 'Audit log'],
  },
];
