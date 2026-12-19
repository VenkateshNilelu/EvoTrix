import type { Metadata, Viewport } from 'next';
import { SwRegister } from '@/components/pwa/sw-register';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://evotrix.co'),
  title: {
    default: 'EVOTRIX — Building What’s Next.',
    template: '%s | EVOTRIX',
  },
  description:
    'Digital solutions, design, and software development agency building scalable websites, custom web apps, e-commerce, and workflow automation.',
  icons: {
    apple: '/icons/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'EVOTRIX',
    title: 'EVOTRIX — Building What’s Next.',
    description:
      'Digital solutions, design, and software development agency building scalable web products and automation.',
  },
};

export const viewport: Viewport = {
  themeColor: '#101426',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-white text-[#101426] flex flex-col">
        {children}
        <SwRegister />
      </body>
    </html>
  );
}
