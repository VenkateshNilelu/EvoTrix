import { describe, expect, it } from 'vitest';
import { allocateMicroPaiseAmount, buildUpiUri } from '@/lib/payments/upi';
import { customRequestSchema, submitUtrSchema } from '@/lib/validation/store';

describe('AuraPay UPI & store validation', () => {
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

  it('validates UTR format and customisation request payload', () => {
    expect(
      submitUtrSchema.safeParse({
        orderId: '123e4567-e89b-12d3-a456-426614174000',
        utr: '435112345678',
      }).success,
    ).toBe(true);

    expect(
      customRequestSchema.safeParse({
        productId: '123e4567-e89b-12d3-a456-426614174000',
        requestedFormat: 'CDR',
        brandName: 'VijayArts',
        notes: 'Change primary colour to Midnight Navy and add tagline.',
      }).success,
    ).toBe(true);
  });
});
