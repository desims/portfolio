import { profile } from '../data/profile';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white py-8 dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8 dark:text-gray-400">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        {profile.contentNotice && <p className="mt-2 text-xs">{profile.contentNotice}</p>}
      </div>
    </footer>
  );
};

export default Footer;
