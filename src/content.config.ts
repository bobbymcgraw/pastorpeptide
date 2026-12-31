import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articleSchema = z.object({
  title: z.string(),
  group: z.string(),
  date: z.string().optional(),
  tags: z.array(z.string()).default([]),
});

const articles = (name: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${name}` }),
    schema: articleSchema,
  });

export const collections = {
  compounds: articles('compounds'),
  guides: articles('guides'),
  vendors: articles('vendors'),
  legal: articles('legal'),
};
