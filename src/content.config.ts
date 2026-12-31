import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const wpis = z.object({
  title: z.string(),
  rok: z.number(),
  nr: z.number(),
  temat: z.enum(['wycieczki', 'wyklady', 'erasmus', 'koncerty', 'zycie']),
  zdjecia: z.number().default(0),
  staryAdres: z.string().optional(),
});

export const collections = {
  aktualnosci: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/aktualnosci' }), schema: wpis }),
  archiwum: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/archiwum' }), schema: wpis }),
};
