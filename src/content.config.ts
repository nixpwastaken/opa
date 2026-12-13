import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    author: z.string().default('opa'),
    tags: z.array(z.string()).default([]),
    accent: z.string().default('#6d5bd0'),
    draft: z.boolean().default(false),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    stack: z.array(z.string()).default([]),
    status: z.enum(['active', 'archived', 'experiment']).default('active'),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    accent: z.string().default('#6d5bd0'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, lab };
