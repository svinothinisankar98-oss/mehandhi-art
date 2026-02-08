import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import ClientLayout from '@/components/ClientLayout';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Kalai Mehandi Art - Professional Mehandi Artist | Bridal & Traditional Designs',
  description: 'Award-winning mehandi artist with 15+ years experience. Specializing in bridal, Arabic, Rajasthani, and traditional mehandi designs. Book your appointment today!',
  keywords: ['mehandi artist', 'bridal mehandi', 'arabic mehandi', 'henna artist', 'wedding mehandi', 'mehandi designs'],
  authors: [{ name: 'Kalai Mehandi Art' }],
  openGraph: {
    title: 'Kalai Mehandi Art - Professional Mehandi Artist',
    description: 'Award-winning mehandi artist with 15+ years experience in bridal and traditional designs.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kalai Mehandi Art - Professional Mehandi Artist',
    description: 'Award-winning mehandi artist with 15+ years experience in bridal and traditional designs.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
