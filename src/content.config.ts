import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    tools: z.array(z.string()),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    link: z.object({ label: z.string(), href: z.string() }).optional(),
  }),
});

export const collections = { portfolio };
