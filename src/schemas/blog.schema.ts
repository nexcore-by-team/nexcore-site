import { z } from 'zod';

export const blogFrontmatterSchema = z
  .object({
    title: z.string().min(5).max(120),
    description: z.string().min(20).max(180),
    category: z.string().min(2).max(40),
    publishedAt: z.iso.date(),
    updatedAt: z.iso.date().optional(),
    draft: z.boolean().default(false),
    cover: z.object({
      url: z.string().regex(/^\/blog\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/),
      alt: z.string().min(3).max(150),
    }),
  })
  .strict()
  .refine(
    ({ publishedAt, updatedAt }) => !updatedAt || updatedAt >= publishedAt,
    { message: 'updatedAt cannot precede publishedAt', path: ['updatedAt'] },
  );

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;
