import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Gun of the Week — run `npm run new-gun` (or add a Markdown file to src/content/guns/), then deploy.
// The newest published `weekOf` is featured; the next three show as "Previously featured".
// Photos sit next to the Markdown file and are referenced by relative path.
const guns = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guns' }),
  schema: ({ image }) =>
    z.object({
      weekOf: z.coerce.date(), // Sunday the week starts, e.g. 2026-11-22
      make: z.string(),
      model: z.string(),
      caliber: z.string(),
      action: z.string().optional(),
      condition: z.enum(['New', 'Used', 'Consignment']).optional(),
      status: z.enum(['In stock', 'On order', 'Sold']).default('In stock'),
      price: z.string().optional(), // leave out to show "Call for price"
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      goodFor: z.array(z.string()).default([]),
      // fit: contain for manufacturer cutouts on white (shown whole on a white panel);
      // the default, cover, fills the card for staged photos like the Tikka's
      image: z.object({ src: image(), alt: z.string(), fit: z.enum(['cover', 'contain']).default('cover') }).optional(),
    }),
});

export const collections = { guns };
