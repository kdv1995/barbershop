import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NANO Barbers | Premium Grooming',
  description: 'Experience the cutting-edge "nanobanaan" grooming at NANO Barbers. Premium haircuts, beard trims, and styling in a neon-lit, modern atmosphere.',
  keywords: 'barber, haircut, premium grooming, nanobanaan, neon, stylish, beard trim',
  openGraph: {
    title: 'NANO Barbers',
    description: 'The finest modern grooming experience. Book your appointment now.',
    url: 'https://nanobarbers.com',
    siteName: 'NANO Barbers',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
