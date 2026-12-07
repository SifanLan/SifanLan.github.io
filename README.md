# Researcher × Creator

A static, research-first personal website built with Astro, TypeScript, Markdown/MDX, and Content Collections. It is designed for a graduate researcher building a long-term public record of projects, notes, and open questions.

## Local development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro. Before publishing, run:

```bash
npm run build
npm run preview
```

## Update your personal profile

Edit `src/data/profile.ts`. This single file contains your name, role, biography, graduate program, university, email, social links, education, and experience. Google Scholar, LinkedIn, and CV links can be added to `socials` later when needed.

Current research topics, questions, and the research log live in `src/data/research.ts`.

Also replace `YOUR_GITHUB_USERNAME` in `astro.config.mjs`, project frontmatter, and this README. If this is a project repository rather than `YOUR_GITHUB_USERNAME.github.io`, add `base: '/REPOSITORY_NAME'` to `astro.config.mjs`; the site's internal URL helper will respect it.

## Add a note

Copy `src/content/notes/_template.md` to a descriptive filename, for example:

```bash
cp src/content/notes/_template.md src/content/notes/openvla.md
```

Update the frontmatter and body. Set `draft: false` when it is ready to publish. Dates are used for chronological sorting. Both `.md` and `.mdx` are supported, and `language` accepts `en` or `zh`.

```yaml
---
title: "My OpenVLA Notes"
date: 2026-09-14
summary: "What I learned while reading and reproducing OpenVLA."
category: "Vision-Language-Action"
tags: ["OpenVLA", "VLA", "Robotics"]
featured: false
draft: false
language: "en"
---
```

Push the file to `main`; GitHub Actions will rebuild and publish the site.

## Add a project

Create a Markdown or MDX file in `src/content/projects/`. The typed schema in `src/content.config.ts` documents and validates every supported frontmatter field: `title`, `description`, `summary`, `year`, `status`, `featured`, `tags`, `cover`, `repo`, `demo`, `paper`, `dataset`, `role`, `team`, and `placeholder`.

Set `placeholder: false` for real work. Use the project body headings `Problem`, `Motivation`, `Approach`, `System / Architecture`, `Experiments`, `Results`, and `What I Learned`.

## Deploy to GitHub Pages

1. Create the repository `YOUR_GITHUB_USERNAME.github.io` and push this project to its `main` branch.
2. In repository **Settings → Pages**, choose **GitHub Actions** as the source.
3. Replace the placeholder `site` value in `astro.config.mjs` with `https://YOUR_GITHUB_USERNAME.github.io`.
4. Push. `.github/workflows/deploy.yml` uses Astro's official deployment action.

For a normal project repository, configure `base: '/REPOSITORY_NAME'` as described above.

## Custom domain

Point your domain's DNS to GitHub Pages, create `public/CNAME` containing the domain (for example `notes.example.com`), change `site` in `astro.config.mjs` to the custom URL, and remove `base` if present.

## Content and routes

- `/` — profile, active topics, selected projects, latest notes, research log
- `/research/` — interests, current questions, reading, honest publications empty state
- `/projects/` and `/projects/[id]/` — filterable archive and project case studies
- `/notes/` and `/notes/[id]/` — searchable knowledge base and long-form notes
- `/about/` — researcher profile and centralized contact links
- `/rss.xml`, `/robots.txt`, sitemap, canonical and social metadata

## Sensible version 2 ideas

- Replace geometric project placeholders with real experiment stills or GIFs.
- Add a typed publications collection when the first publication exists.
- Generate social cards from note frontmatter at build time.
- Add richer full-text indexing only if the note archive outgrows the current static search.
