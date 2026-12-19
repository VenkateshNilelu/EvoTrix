import { describe, expect, it } from 'vitest';
import { allocateMicroPaiseAmount, buildUpiUri } from '@/lib/payments/upi';
import { createOrderSchema, customRequestSchema, submitUtrSchema } from '@/lib/validation/store';
import { normalizeSupabaseUrl } from '@/lib/supabase/client';

describe('AuraPay UPI, URL normalization & store validation', () => {
  it('normalizes Supabase URLs by stripping trailing paths like /rest/v1', () => {
    expect(normalizeSupabaseUrl('https://abc.supabase.co/rest/v1/')).toBe(
      'https://abc.supabase.co',
    );
    expect(normalizeSupabaseUrl('https://abc.supabase.co/')).toBe('https://abc.supabase.co');
  });

  it('builds NPCI-compliant UPI URI with unencoded @ and mode=00', () => {
    const uri = buildUpiUri({
      upiId: 'designer@upi',
      payeeName: 'EVOTRIX',
      amount: 199.02,
      orderRef: 'ORD123',
    });
    expect(uri).toContain('pa=designer@upi');
    expect(uri).toContain('am=199.02');
    expect(uri).toContain('mode=00');
  });

  it('allocates unique micro-paise amounts avoiding pending collisions', () => {
    expect(allocateMicroPaiseAmount(199, [199, 199.01])).toBe(199.02);
  });

  it('validates multi-format order including ZIP, UTR, and customisation request', () => {
    expect(
      createOrderSchema.safeParse({
        productId: '123e4567-e89b-12d3-a456-426614174000',
        formats: ['PNG', 'CDR', 'ZIP'],
      }).success,
    ).toBe(true);

    expect(
      submitUtrSchema.safeParse({
        orderId: '123e4567-e89b-12d3-a456-426614174000',
        utr: '435112345678',
      }).success,
    ).toBe(true);

    expect(
      customRequestSchema.safeParse({
        productId: '123e4567-e89b-12d3-a456-426614174000',
        requestedFormat: 'ZIP',
        brandName: 'VijayArts',
        notes: 'Change primary colour to Midnight Navy and add tagline.',
      }).success,
    ).toBe(true);
  });
});
