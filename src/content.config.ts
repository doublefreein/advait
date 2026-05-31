import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Image (GitHub or external URL) or YouTube embed */
const mediaItem = z.object({
  type: z.enum(['image', 'youtube']).optional(),
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  host: z.enum(['github', 'external']).optional(),
});

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/updates' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    phase: z.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    featured_image: z.string().optional(),
    featured_video: mediaItem.optional(),
    gallery: z.array(mediaItem).default([]),
  }),
});

const phases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/phases' }),
  schema: z.object({
    title: z.string(),
    phase_id: z.string(),
    order: z.number(),
    methods: z.array(z.string()).default([]),
    materials: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
    hero_image: z.string().optional(),
    hero_video: mediaItem.optional(),
    gallery: z.array(mediaItem).default([]),
    diagrams: z.array(mediaItem).default([]),
  }),
});

export const collections = { updates, phases };
