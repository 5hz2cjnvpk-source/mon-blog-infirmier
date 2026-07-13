import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/articles" }),
  schema: z.object({
    title: z.string().default("Article sans titre"),
    description: z.string().optional().default("Cliquez pour lire"),
    pubDate: z.any().optional(),
    category: z.string().optional().default("Bloc Opératoire"),
    image: z.string().optional(), 
  }),
});

export const collections = { articles };