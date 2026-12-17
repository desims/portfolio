export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  note?: string;
  href?: string;
}

/** Courses and credentials. Add `href` only when the credential page is public. */
export const certifications: Certification[] = [
  {
    id: 'sample-credential',
    name: 'Sample credential or course',
    issuer: 'Issuer',
    year: '2026',
    note: 'Replace with the focus of the course, such as agent evaluation or cloud architecture.',
  },
  {
    id: 'sample-learning',
    name: 'Sample ongoing study',
    issuer: 'Self-directed',
    year: '2026',
    note: 'Replace with a concrete learning track: a book, a lab series, or a certification in progress.',
  },
];
