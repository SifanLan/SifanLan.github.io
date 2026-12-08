import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    summary: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    language: z.enum(['en', 'zh']).default('en'),
    socialTitle: z.string().optional(),
    socialSummary: z.string().optional()
  })
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    summary: z.string(),
    year: z.number().optional(),
    period: z.string().optional(),
    status: z.string().optional(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverFit: z.enum(['cover', 'contain']).optional(),
    coverAlt: z.string().optional(),
    assemblyOverview: z.string().optional(),
    award: z.string().optional(),
    videoSlots: z.array(z.object({
      title: z.string(),
      kind: z.enum(['simulation', 'real']).optional(),
      portrait: z.boolean().optional(),
      src: z.string().optional(),
      poster: z.string().optional()
    })).optional(),
    mediaGallery: z.array(z.object({
      title: z.string(),
      src: z.string(),
      alt: z.string()
    })).optional(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    paper: z.url().optional(),
    dataset: z.url().optional(),
    role: z.string(),
    team: z.string().optional(),
    placeholder: z.boolean().default(true)
  })
});

export const collections = { notes, projects };
