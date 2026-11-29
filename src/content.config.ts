import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const projetos = defineCollection({
  loader: glob({ base: './src/content/projetos', pattern: '**/*.md' }),
  schema: z.object({
    nome: z.string(),
    resumo: z.string(),
    tecnologias: z.array(z.string()),
    ordem: z.number().int(),
    imagem: z.string().startsWith('/portfolio/').optional(),
    diagramaAlt: z.string().optional(),
    resultado: z.string().optional(),
  }),
});

export const collections = { blog, projetos };
