import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import { profile, type SocialKind } from '../data/profile';
import { publicUrl } from '../lib/publicUrl';
import Section from './Section';

const icons: Record<SocialKind, IconType> = {
  email: FaEnvelope,
  linkedin: FaLinkedin,
  github: FaGithub,
};

const Contact = () => {
  const resumeHref = profile.resumePath ? publicUrl(profile.resumePath) : `mailto:${profile.email}`;
  const resumeLabel = profile.resumePath ? 'Download resume' : 'Request resume';

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Contact and resume"
      intro={profile.contactIntro}
      tone="muted"
    >
      <div className="mb-10 text-center">
        <a href={resumeHref} className="btn-primary" download={profile.resumePath || undefined}>
          {resumeLabel}
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {profile.socials.map((item, index) => {
          const Icon = icons[item.kind];
          return (
            <motion.a
              key={item.kind}
              href={item.href}
              target={item.kind === 'email' ? undefined : '_blank'}
              rel={item.kind === 'email' ? undefined : 'noopener noreferrer'}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="card flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm font-medium">{item.value}</span>
              </span>
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
};

export default Contact;
