import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'PeakSpin: twelve games, one challenge',
  description: "Solitaire, Mahjong, FreeCell, Spider, Don't Get Mad, Tic-Tac-Toe and six more games in one app. Play solo, with friends on the same Wi-Fi or online.",
  // `/` otvara jezik browsera; pregled linka je na engleskom (public/og-en.png)
  openGraph: {
    title: 'PeakSpin: twelve games, one challenge',
    description: "Solitaire, Mahjong, FreeCell, Spider, Don't Get Mad, Tic-Tac-Toe and six more games in one app. Play solo, with friends on the same Wi-Fi or online.",
    siteName: site.name,
    type: 'website',
    url: '/',
    images: [{ url: '/og-en.png', width: 1200, height: 630, alt: 'PeakSpin' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-en.png'] },
  alternates: { canonical: '/bs/', languages: { bs: '/bs/', en: '/en/' } },
};

/**
 * Root layout samo za početnu adresu `/` (stranice su u `[lang]`, koji ima svoj root layout).
 * Mora postojati kao stranica: `next dev` ne servira public/index.html na `/`.
 */
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bs">
      <body style={{ background: '#0a0f1e', color: '#fff', fontFamily: 'system-ui, sans-serif', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
