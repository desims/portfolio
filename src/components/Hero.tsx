import { motion } from 'framer-motion';
import { profile } from '../data/profile';

const Hero = () => {
  return (
    <section
      id="top"
      className="bg-gradient-to-b from-white to-gray-50 pt-28 dark:from-gray-900 dark:to-gray-800"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="eyebrow">{profile.role}</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-5 text-xl text-gray-700 dark:text-gray-200 sm:text-2xl">{profile.headline}</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
            {profile.introduction}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View projects
            </a>
            <a href="#contact" className="btn-secondary">
              Contact
            </a>
          </div>

          <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
            <span className="text-gray-400">·</span>
            {profile.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
