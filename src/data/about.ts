export interface Principle {
  title: string;
  text: string;
}

export const about = {
  intro: 'How I approach building AI that has to live inside real systems.',
  paragraphs: [
    'I work where models meet software. That means agents with a defined job, retrieval that can be checked, and integrations that respect authentication, data boundaries, and the tools a team already runs.',
    'Solutions engineering is part of the same job. I translate an operational problem into a system people can operate: clear inputs, limited actions, evaluation, and a path for a person to take back control.',
  ],
  principles: [
    {
      title: 'Agents with a job',
      text: 'Give the system a narrow task, explicit tools, and a stop condition. Open-ended autonomy is not a requirement.',
    },
    {
      title: 'Solutions, not demos',
      text: 'A prompt that works once is a starting point. The useful version has evaluation, failure handling, and a place in the workflow.',
    },
    {
      title: 'Integration first',
      text: 'Models sit beside existing APIs, queues, and permissions. The surrounding system decides what the model is allowed to do.',
    },
  ] satisfies Principle[],
};
