import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const text = z.preprocess((value) => (value == null ? '' : String(value)), z.string());

const stringList = z.preprocess((value) => {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object' && 'text' in item) {
        return String((item as { text?: unknown }).text ?? '').trim();
      }
      return '';
    })
    .filter(Boolean);
}, z.array(z.string()));

const modules = z.preprocess((value) => {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => item && typeof item === 'object')
    .map((item) => {
      const row = item as Record<string, unknown>;
      return {
        title: row.title == null ? '' : String(row.title),
        body: row.body == null ? '' : String(row.body),
      };
    });
}, z.array(z.object({ title: z.string(), body: z.string() })));

const gallery = z.preprocess((value) => {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => item && typeof item === 'object')
    .map((item) => {
      const row = item as Record<string, unknown>;
      return {
        image: row.image == null ? '' : String(row.image),
        alt: row.alt == null ? '' : String(row.alt),
        caption: row.caption == null ? '' : String(row.caption),
      };
    })
    .filter((item) => item.image);
}, z.array(z.object({ image: z.string(), alt: z.string(), caption: z.string() })));

const optionalNumber = z.preprocess((value) => {
  if (value == null || value === '') return undefined;
  const number = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(number) ? number : undefined;
}, z.number().optional());

const work = defineCollection({
  loader: glob({ pattern: '**/*.{yml,yaml}', base: './src/content/work' }),
  schema: z.object({
    title: text,
    headline: text,
    summary: text,
    lede: text,
    context: text,
    role: text,
    stack: stringList,
    problem: text,
    approach: text,
    architecture_image: text,
    architecture_alt: text,
    architecture_caption: text,
    architecture_body: text,
    architecture_width: optionalNumber,
    architecture_height: optionalNumber,
    modules,
    illustration: z.preprocess(
      (value) => (value === 'crm' || value === 'membership' ? value : 'none'),
      z.enum(['none', 'crm', 'membership']),
    ),
    preview: text,
    gallery,
    ai_engineering: text,
    outcome_line: text,
    outcome: text,
    confidentiality: text,
    order: z.preprocess((value) => {
      const number = typeof value === 'number' ? value : Number(value);
      return Number.isFinite(number) ? number : 99;
    }, z.number()),
    published: z.preprocess((value) => {
      if (value === false || value === 'false' || value === 'hide') return false;
      return true;
    }, z.boolean()),
  }),
});

export const collections = { work };
