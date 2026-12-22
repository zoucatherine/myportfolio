# Catherine Zou portfolio

A static React portfolio built with Vite. No backend or environment variables are required.

## Run locally

Install Node.js 24, then run:

```sh
npm install
npm run dev
```

Use `npm run build` to create the `dist` folder and `npm run preview` to preview it.

## Content

Edit `src/lib/portfolio.js` for project, experience, coursework, and contact details. Experience dates and descriptions, the Kumon title, project details and stacks, coursework, contact details, and external links need confirmation before publishing. Project artwork is in `src/assets/projects`. Replace `public/Catherine_Zou_Resume.pdf` to update the linked r?sum?.

## Deploy

1. Commit and push the project, including `package-lock.json` and `public/Catherine_Zou_Resume.pdf`, to a Git repository.
2. In Vercel, select **Add New ? Project** and import that repository. If it is in a monorepo, select this app's directory as the root directory.
3. Use the Vite preset (build command `npm run build`, output directory `dist`). Node.js 24 is specified in `package.json`; no environment variables are needed.
4. Deploy, then check the site and r?sum? link in the preview before sharing the production URL.

Vercel automatically builds subsequent pushes to the connected repository. See the [Vercel Vite guide](https://vercel.com/docs/frameworks/frontend/vite).

For GitHub Pages, build with `npm run build` and publish the contents of `dist` using GitHub Actions or a Pages deployment branch. The relative Vite base supports both a repository subpath and a custom domain.
