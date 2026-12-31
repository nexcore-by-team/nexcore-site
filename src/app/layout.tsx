import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { siteConfig } from '@/config/site';
import { homeTitle, isSiteIndexable, siteOrigin } from '@/config/seo';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains',
  weight: '400',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: homeTitle,
  description: siteConfig.description,
  robots: { index: isSiteIndexable, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark motion-safe:scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
