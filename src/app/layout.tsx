import type { Metadata, Viewport } from 'next';
import { Inter, Roboto_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
});

// Define the base URL relative to environment
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : new URL('https://sainpse.ai');

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title: {
    default: 'Sainpse Emergence | Collective Intelligence Solutions',
    template: '%s | Sainpse Emergence'
  },
  description: 'Where human intelligence meets artificial emergence. Transforming businesses through the power of collective intelligence - Development, Consulting, and Data Science services.',
  keywords: ['AI', 'collective intelligence', 'software development', 'consulting', 'data science', 'digital transformation'],
  authors: [{ name: 'Sainpse Emergence' }],
  openGraph: {
    title: 'Sainpse Emergence | Collective Intelligence Solutions',
    description: 'Where human intelligence meets artificial emergence. Transforming businesses through the power of collective intelligence.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Sainpse Emergence',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sainpse Emergence | Collective Intelligence Solutions',
    description: 'Where human intelligence meets artificial emergence. Transforming businesses through the power of collective intelligence.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05080A',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`}>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

