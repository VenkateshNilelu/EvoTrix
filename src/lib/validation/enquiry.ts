import { z } from 'zod';

export const PROJECT_TYPES = [
  'Website Development',
  'E-commerce Development',
  'Custom Web Application',
  'UI/UX Design',
  'Branding & Graphic Design',
  'Digital Business Solutions',
  'Workflow Automation',
  'Website Maintenance & Support',
] as const;

export const BUDGET_RANGES = [
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
] as const;

export const CONTACT_METHODS = ['Email', 'Phone', 'WhatsApp'] as const;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal('')),
  company: z.string().trim().min(1, 'Please enter your company or project name.').max(120),
  projectType: z.enum(PROJECT_TYPES, {
    errorMap: () => ({ message: 'Please select a project type.' }),
  }),
  budgetRange: z.enum(BUDGET_RANGES, {
    errorMap: () => ({ message: 'Please select an estimated budget range.' }),
  }),
  description: z
    .string()
    .trim()
    .min(20, 'Please describe your project in at least 20 characters.')
    .max(3000),
  preferredContact: z.enum(CONTACT_METHODS, {
    errorMap: () => ({ message: 'Please select a preferred contact method.' }),
  }),
  referenceUrl: z
    .string()
    .trim()
    .url('Please enter a valid URL (including https://).')
    .max(300)
    .optional()
    .or(z.literal('')),
  // Honeypot field for spam bots (must remain empty)
  website: z.string().max(0).optional().or(z.literal('')),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
