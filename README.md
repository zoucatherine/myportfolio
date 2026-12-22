# Catherine Zou portfolio

A static React portfolio built with Vite. No backend or environment variables are required.

## Run locally

Install a current Node.js LTS release (Node 20.19+ or 22.12+), then run:

```sh
npm install
npm run dev
```

Use `npm run build` to create the `dist` folder and `npm run preview` to preview it.

## Content

Edit `src/lib/portfolio.js` for project, experience, coursework, and contact details. Experience dates and descriptions, the Kumon title, project details and stacks, coursework, contact details, and external links need confirmation before publishing. Project artwork is in `src/assets/projects`. Replace `public/resume.html` with a real resume page or file and update the resume links in the components.

## Deploy

For Vercel, import the repository and use the Vite defaults: build command `npm run build`, output directory `dist`.

For GitHub Pages, build with `npm run build` and publish the contents of `dist` using GitHub Actions or a Pages deployment branch. The relative Vite base supports both a repository subpath and a custom domain.
