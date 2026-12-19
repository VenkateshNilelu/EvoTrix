import { z } from 'zod';

export const enquiryStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['new', 'in_review', 'replied', 'archived']),
  adminNotes: z.string().max(2000).optional(),
});

export const portfolioMutationSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(10).max(500),
  challenge: z.string().trim().min(10).max(1000),
  solution: z.string().trim().min(10).max(1000),
  stack: z.array(z.string().trim().min(1)).min(1),
  isSample: z.boolean().default(true),
  published: z.boolean().default(true),
});

export const faqMutationSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10).max(2000),
  sortOrder: z.number().int().min(0).max(1000).default(0),
  published: z.boolean().default(true),
});

export const testimonialMutationSchema = z.object({
  authorName: z.string().trim().min(2).max(120),
  authorRole: z.string().trim().min(2).max(120),
  quote: z.string().trim().min(10).max(1000),
  isSample: z.boolean().default(true),
  published: z.boolean().default(false),
});

export const siteSettingMutationSchema = z.object({
  key: z.string().trim().min(2).max(80).regex(/^[a-z0-9_]+$/),
  value: z.string().trim().min(1).max(1000),
  isPublic: z.boolean().default(true),
});
