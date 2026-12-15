import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Page copy per locale: src/content/pages/{en,nl}/<slug>.md -> id "en/<slug>". */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kicker: z.string(),
    h1: z.string(),
    lead: z.string(),
    cta: z.object({ label: z.string(), href: z.string() }).optional(),
    legal: z.boolean().default(false),
  }),
});

export const collections = { pages };
