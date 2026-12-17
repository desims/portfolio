# AI Engineer Portfolio

Static portfolio built with React, TypeScript, Vite, and Tailwind CSS. It deploys to GitHub Pages with no backend.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Edit content

All copy lives in `src/data`. Start with `profile.ts`, then replace the sample entries in the other files. Put a resume PDF in `public/` and set `resumePath` to that file name.

## GitHub Pages

The site is a project page for this repository. Local dev uses base `/`. GitHub Actions sets `GITHUB_REPOSITORY`, and the build uses `/portfolio/` so assets resolve on `https://desims.github.io/portfolio/`.

Override that with `BASE_PATH` if the repository name changes. A user site (`*.github.io`) stays on `/`.

Push to `master` to run `.github/workflows/deploy.yml`. In the repository settings, set Pages to deploy from GitHub Actions.
