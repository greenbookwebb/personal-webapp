import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    note: z.string().optional(), // small hand-written label, e.g. "start here"
    external: z.url({ protocol: /^https?$/ }).optional(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { writing }
