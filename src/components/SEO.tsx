import { Helmet } from 'react-helmet-async';
import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';
import { publicUrl } from '../lib/publicUrl';

export default function SEO() {
  const { title, description, siteUrl } = profile.seo;
  const knowsAbout = skillGroups.flatMap((group) => group.skills);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    url: siteUrl,
    sameAs: profile.socials.filter((item) => item.kind !== 'email').map((item) => item.href),
    knowsAbout,
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={profile.name} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={siteUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={`${profile.name} — Portfolio`} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <meta name="theme-color" content="#2563eb" />
      <link rel="icon" type="image/svg+xml" href={publicUrl('favicon.svg')} />
      <link rel="apple-touch-icon" href={publicUrl('apple-touch-icon.png')} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}
