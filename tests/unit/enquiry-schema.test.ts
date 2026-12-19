import { describe, expect, it } from 'vitest';
import { enquirySchema } from '@/lib/validation/enquiry';

describe('enquirySchema', () => {
  const validPayload = {
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    phone: '+91 9876543210',
    company: 'Acme Retail',
    projectType: 'Website Development' as const,
    budgetRange: '₹50,000 – ₹1,50,000' as const,
    description: 'We need a fast Next.js website with enquiry capture and clean mobile UX.',
    preferredContact: 'Email' as const,
    referenceUrl: 'https://example.com',
    website: '',
  };

  it('accepts a valid enquiry payload', () => {
    const result = enquirySchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it('rejects short descriptions and invalid URLs', () => {
    const result = enquirySchema.safeParse({
      ...validPayload,
      description: 'Too short',
      referenceUrl: 'not-a-url',
    });
    expect(result.success).toBe(false);
  });

  it('rejects non-empty honeypot website field', () => {
    const result = enquirySchema.safeParse({
      ...validPayload,
      website: 'https://spam-bot.example',
    });
    expect(result.success).toBe(false);
  });
});
