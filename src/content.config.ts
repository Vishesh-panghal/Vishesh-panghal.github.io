import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    summary: z.string(),
    area: z.string(),
    kind: z.enum(['research-software', 'public-investigation']),
    status: z.enum(['software-released', 'public-investigation']),
    statusLabel: z.string(),
    visibility: z.enum(['public']),
    released: z.string(),
    lastUpdated: z.string(),
    version: z.string().optional(),
    license: z.string().optional(),
    languages: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    links: z.object({
      doi: z.url(),
      conceptDoi: z.url().optional(),
      orcid: z.url().optional(),
      repository: z.url().optional(),
      releaseTag: z.url().optional(),
    }),
    relatedDatasets: z
      .array(
        z.object({
          name: z.string(),
          doi: z.string().optional(),
          accessNote: z.string(),
        })
      )
      .default([]),
    limitations: z.string().optional(),
    bibtex: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    type: z.enum([
      'journal-article',
      'conference-paper',
      'book-chapter',
      'preprint',
      'research-software',
    ]),
    status: z.enum(['published', 'accepted', 'preprint', 'software-released']),
    statusLabel: z.string(),
    year: z.number(),
    released: z.string(),
    venue: z.string(),
    doi: z.url().optional(),
    url: z.url().optional(),
    version: z.string().optional(),
    license: z.string().optional(),
    citation: z.string(),
    bibtex: z.string().optional(),
    relatedProject: z.string().optional(),
  }),
});

export const collections = {
  research,
  publications,
};
