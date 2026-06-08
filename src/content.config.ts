import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One entry per page-per-language. Files live at:
//   src/content/pages/<slug>.<lang>.md   e.g. community.ar.md
// Frontmatter carries the title + ordering; the body is the page text.
const pages = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/pages',
    // Keep the language suffix in the id so community.ar / community.fr /
    // community.en stay distinct instead of collapsing to "community".
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['ar', 'fr', 'en']),
    slug: z.string(),
    description: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = { pages };
