import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

declare const process: {
  env: Record<string, string | undefined>;
};

/**
 * Local dev uses `/`. GitHub Actions sets GITHUB_REPOSITORY, so a project
 * site such as desims/portfolio is built with base `/portfolio/`.
 * A user site (`*.github.io`) stays at `/`. Override with BASE_PATH.
 */
function resolveBase(): string {
  const fromEnv = process.env.BASE_PATH?.trim();
  if (fromEnv) {
    const withLeadingSlash = fromEnv.startsWith('/') ? fromEnv : `/${fromEnv}`;
    return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
  }

  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
  if (!repo || repo.endsWith('.github.io')) return '/';
  return `/${repo}/`;
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animations: ['framer-motion'],
        },
      },
    },
  },
});
