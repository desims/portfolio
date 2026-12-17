import { certifications } from '../data/certifications';
import Section from './Section';

const Certifications = () => {
  return (
    <Section
      id="certifications"
      eyebrow="Learning"
      title="Certifications and learning"
      intro="Credentials and study that support the engineering work above."
    >
      <ul className="mx-auto max-w-3xl divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:divide-gray-700 dark:border-gray-700 dark:bg-gray-800">
        {certifications.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.issuer}</p>
              {item.note && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{item.note}</p>}
              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  View credential
                </a>
              )}
            </div>
            <p className="text-sm font-medium text-primary">{item.year}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Certifications;
