import { describe, expect, it } from 'vitest';
import {
  enquiryStatusSchema,
  faqMutationSchema,
  portfolioMutationSchema,
} from '@/lib/validation/admin';

describe('admin validation schemas', () => {
  it('validates enquiry status updates', () => {
    expect(
      enquiryStatusSchema.safeParse({
        id: '123e4567-e89b-12d3-a456-426614174000',
        status: 'in_review',
        adminNotes: 'Sent follow-up',
      }).success,
    ).toBe(true);
  });

  it('rejects invalid portfolio slugs', () => {
    expect(
      portfolioMutationSchema.safeParse({
        slug: 'Invalid Slug!',
        title: 'Test Project',
        category: 'Web',
        summary: 'Summary text long enough',
        challenge: 'Challenge text long enough',
        solution: 'Solution text long enough',
        stack: ['Next.js'],
      }).success,
    ).toBe(false);
  });

  it('validates FAQ creation', () => {
    expect(
      faqMutationSchema.safeParse({
        question: 'How long does a build take?',
        answer: 'Typical builds take 3 to 6 weeks depending on scope.',
        sortOrder: 1,
      }).success,
    ).toBe(true);
  });
});
