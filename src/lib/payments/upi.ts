import QRCode from 'qrcode';

export interface UpiParams {
  upiId: string;
  payeeName: string;
  amount: number;
  orderRef: string;
  note?: string;
}

/**
 * Builds an NPCI-compliant UPI payment URI (adapted from AuraPay MIT).
 * Keeps '@' unencoded in 'pa' and appends 'mode=00' to prevent bank app rejections.
 */
export function buildUpiUri({ upiId, payeeName, amount, orderRef, note }: UpiParams): string {
  const formattedAmount = amount.toFixed(2);
  const pn = encodeURIComponent(payeeName);
  const tn = encodeURIComponent(note || `EVOTRIX Order ${orderRef}`);
  const tr = encodeURIComponent(orderRef);
  return `upi://pay?pa=${upiId}&pn=${pn}&am=${formattedAmount}&cu=INR&tr=${tr}&tn=${tn}&mode=00`;
}

export function buildAppIntentLinks(upiUri: string) {
  const query = upiUri.replace(/^upi:\/\/pay\?/, '');
  return {
    universal: upiUri,
    gpay: `tez://upi/pay?${query}`,
    phonepe: `phonepe://pay?${query}`,
    paytm: `paytmmp://pay?${query}`,
  };
}

/**
 * Allocates a unique micro-paise slot (base + 0.00..0.99) not currently in activePending.
 */
export function allocateMicroPaiseAmount(
  baseAmount: number,
  activePending: number[],
): number | null {
  const taken = new Set(activePending.map((n) => n.toFixed(2)));
  const baseCents = Math.round(baseAmount * 100);

  for (let offset = 0; offset < 100; offset++) {
    const candidate = ((baseCents + offset) / 100).toFixed(2);
    if (!taken.has(candidate)) {
      return Number(candidate);
    }
  }
  return null;
}

export async function generateUpiQrDataUrl(upiUri: string): Promise<string> {
  return QRCode.toDataURL(upiUri, {
    errorCorrectionLevel: 'H',
    margin: 2,
    width: 280,
    color: { dark: '#101426', light: '#FFFFFF' },
  });
}
