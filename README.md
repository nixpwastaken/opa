# opa

A static site built with [Astro](https://astro.build), meant to be hosted at
`opa.i0123456789.com`.

## Pages

- `/` — home, with the latest 4 lab entries and latest 4 blog posts
- `/lab` — a 3x3 grid of all projects; each links to `/lab/[slug]`
- `/blog` — a list of all posts; each links to `/blog/[slug]`
- `/contacts` — social links and a dummy (non-functional) email form

## Content

Projects and posts live as markdown files in `src/content/lab/` and
`src/content/blog/`, typed via `src/content.config.ts`. All current content
is placeholder data — swap the markdown files for real projects and posts,
or add more; both `/lab` and the home page's "From the lab" section update
automatically, as does `/blog` and the home page's "Latest from the blog".

Each entry's `accent` frontmatter field drives its placeholder thumbnail
(no real images are used anywhere on the site).

## Development

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Deploying to opa.i0123456789.com

Every push to `main` builds the site and publishes it to GitHub Pages via
`.github/workflows/deploy.yml`. In the repo's Settings → Pages, the source must
be "GitHub Actions" and the custom domain `opa.i0123456789.com`. In DNS, `opa`
is a CNAME to `<github-username>.github.io`.

The contact form in `/contacts` is a visual placeholder only — it needs a
real backend (a form API, a serverless function, etc.) before it can send
anything.
