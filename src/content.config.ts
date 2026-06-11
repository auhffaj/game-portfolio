import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const linkSchema = z.object({
  demo: z.string().url().optional().or(z.literal('')),
  video: z.string().url().optional().or(z.literal('')),
  repo: z.string().url().optional().or(z.literal('')),
  store: z.string().url().optional().or(z.literal('')),
  article: z.string().url().optional().or(z.literal(''))
}).default({});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['prototype', 'in-development', 'paused', 'released']),
    genre: z.string(),
    engine: z.string(),
    period: z.string(),
    pitch: z.string(),
    featured: z.boolean().default(false),
    priority: z.number().int().min(1).default(99),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    links: linkSchema
  })
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devlog' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    project: z.string().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { projects, devlog };
