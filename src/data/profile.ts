/**
 * Site identity. Replace every value in this file, then update the other
 * files in `src/data` before publishing.
 */
export type SocialKind = 'email' | 'linkedin' | 'github';

export interface SocialLink {
  label: string;
  value: string;
  href: string;
  kind: SocialKind;
}

export const profile = {
  name: 'Your Name',
  role: 'AI Engineer',
  headline: 'Agentic AI, applied solutions, and systems integration.',
  introduction:
    'I design AI systems that take action through tools and APIs, and I connect those systems to the products and platforms already in use.',
  availability: 'Open to AI engineering roles',
  location: 'Your city',
  email: 'you@example.com',
  /** File name inside `public/`, or an empty string until the PDF is added. */
  resumePath: '',
  contentNotice: 'Sample content for layout. Replace the files in src/data before you publish.',
  contactIntro:
    'I am interested in roles and collaborations around agentic systems, AI solutions engineering, and integrating models into existing software.',
  seo: {
    title: 'Your Name — AI Engineer',
    description:
      'Portfolio of an AI engineer focused on agentic systems, AI solutions, and systems integration.',
    siteUrl: 'https://desims.github.io/portfolio/',
  },
  socials: [
    {
      label: 'Email',
      value: 'you@example.com',
      href: 'mailto:you@example.com',
      kind: 'email',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/your-handle',
      href: 'https://www.linkedin.com/in/your-handle',
      kind: 'linkedin',
    },
    {
      label: 'GitHub',
      value: 'github.com/desims',
      href: 'https://github.com/desims',
      kind: 'github',
    },
  ] satisfies SocialLink[],
};
