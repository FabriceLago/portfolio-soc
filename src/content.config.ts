import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const enquetes = defineCollection({
  loader: glob({ base: './src/content/enquetes', pattern: '**/*.md' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    plateforme: z.string(),
    competence: z.string(),
    outils: z.array(z.string()),
    resume: z.string(),
    technique: z
      .string()
      .regex(/^T\d{4}(\.\d{3})?$/)
      .optional(),
  }),
});

export const collections = { enquetes };