import { z } from 'zod';

export const DESIGN_FORMATS = ['PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'ZIP', 'BUNDLE'] as const;
export const PRODUCT_CATEGORIES = [
  'Logos',
  'Flexes & Banners',
  '3D Designs',
  'Social Media',
  'Print & Packaging',
] as const;

export const createOrderSchema = z.object({
  productId: z.string().uuid(),
  formats: z.array(z.enum(DESIGN_FORMATS)).min(1, 'Select at least one file format.'),
  offerCode: z.string().trim().max(40).optional().or(z.literal('')),
  customRequestId: z.string().uuid().optional(),
});

export const submitUtrSchema = z.object({
  orderId: z.string().uuid(),
  utr: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9]{10,24}$/, 'Enter a valid 10–24 character UPI UTR / Reference ID.'),
});

export const customRequestSchema = z.object({
  productId: z.string().uuid(),
  requestedFormat: z.enum(DESIGN_FORMATS),
  brandName: z.string().trim().min(2, 'Enter your brand or business name.').max(120),
  notes: z
    .string()
    .trim()
    .min(15, 'Describe the colours, text, or changes you want (min 15 chars).')
    .max(2000),
  referenceUrl: z
    .string()
    .trim()
    .url('Enter a valid URL starting with https://')
    .max(300)
    .optional()
    .or(z.literal('')),
});

export const adminOfferSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{3,24}$/, 'Code must be 3–24 uppercase letters/numbers.'),
  title: z.string().trim().min(3).max(120),
  discountPercent: z.coerce.number().int().min(1).max(90),
  active: z.boolean().default(true),
});

export const adminQuoteCustomRequestSchema = z.object({
  requestId: z.string().uuid(),
  quotedAmount: z.coerce.number().min(0.1).max(500000),
  action: z.enum(['accept', 'reject']),
});
