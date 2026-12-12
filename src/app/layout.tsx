
import './globals.css';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SITE } from '@/lib/site';
import { Wix_Madefor_Display, Wix_Madefor_Text } from 'next/font/google';

const display = Wix_Madefor_Display({ subsets: ['latin'], variable: '--font-wix-display' });
const text = Wix_Madefor_Text({ subsets: ['latin'], variable: '--font-wix-text' });

const title = `${SITE.name} | ${SITE.tagline}`;

// Images come from app/opengraph-image.tsx. Titles and descriptions for social
// cards are filled in by Next.js from each page's own metadata.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: 'rehabilitation center, addiction treatment, NGO, de-addiction, substance abuse, Chennai',
  creator: SITE.name,
  publisher: SITE.name,
  openGraph: {
    siteName: SITE.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

/**
 * Root layout — minimal HTML shell shared by all routes.
 *
 * Route groups handle the different layout shells:
 *   (public)  → public website with Header, Navbar, Footer, SplashScreen
 *   admin     → admin portal with sidebar, no public chrome
 *
 * Analytics and SpeedInsights are loaded here so they cover all routes.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth! ${display.variable} ${text.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
