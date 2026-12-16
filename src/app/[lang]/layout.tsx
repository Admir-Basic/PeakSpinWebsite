import type { Metadata } from 'next';
import Link from 'next/link';
import { GamesMenu } from '@/components/games-menu';
import { NavLink } from '@/components/nav-link';
import { notFound } from 'next/navigation';
import { LangSwitch } from '@/components/lang-switch';
import { RevealObserver } from '@/components/reveal';
import { THEME_SCRIPT, ThemeSwitch } from '@/components/theme-switch';
import { UpdateBanner } from '@/components/update-banner';
import { VisitBeacon } from '@/components/visit';
import { dict } from '@/lib/dict';
import { menuGames } from '@/lib/game-list';
import { LANGS, isLang, site, type Lang } from '@/lib/site';
import '../globals.css';

export const dynamicParams = false;

/** Kratak naslov i tekst za pregled linka (dugi `metaDescription` ostaje za pretraživače). */
const SHARE = {
  bs: { title: 'PeakSpin: dvanaest igara, jedan izazov', text: 'Solitaire, Mahjong, FreeCell, Spider, Ne ljuti se, Iks-oks i još šest igara u jednoj aplikaciji. Igraj sam, sa društvom na istom Wi-Fi-ju ili online.' },
  en: { title: 'PeakSpin: twelve games, one challenge', text: "Solitaire, Mahjong, FreeCell, Spider, Don't Get Mad, Tic-Tac-Toe and six more games in one app. Play solo, with friends on the same Wi-Fi or online." },
} as const;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  const l: Lang = isLang(lang) ? lang : 'bs';
  const d = dict[l];
  return {
    metadataBase: new URL(site.url),
    title: { default: d.metaTitle, template: `%s · ${site.name}` },
    description: d.metaDescription,
    // slika za dijeljenje linka (Slack, WhatsApp, Viber, Facebook…): public/og-<jezik>.png iz `pnpm gen:icons` u ../app
    openGraph: {
      title: SHARE[l].title,
      description: SHARE[l].text,
      siteName: site.name,
      type: 'website',
      url: `/${l}/`,
      locale: l === 'bs' ? 'bs_BA' : 'en_US',
      images: [{ url: `/og-${l}.png`, width: 1200, height: 630, alt: SHARE[l].title }],
    },
    twitter: { card: 'summary_large_image', title: SHARE[l].title, description: SHARE[l].text, images: [`/og-${l}.png`] },
    alternates: { languages: { bs: '/bs/', en: '/en/' } },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict[lang];
  const other: Lang = lang === 'bs' ? 'en' : 'bs';
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        {/* bez JavaScripta: sve sekcije odmah vidljive (animacije otkrivanja trebaju RevealObserver) */}
        <noscript>
          <style>{'.reveal,.reveal .deal-card{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <RevealObserver />
        {/* zaglavlje ostaje gore pri skrolanju (sticky), preko sadržaja sa zamućenom pozadinom */}
        <div className="sticky top-0 z-50 site-header border-b border-white/10 backdrop-blur-md">
          <header className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
            <Link href={`/${lang}/`} className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="" width={36} height={36} className="size-9 rounded-lg" />
              <span className="hidden text-lg font-extrabold tracking-tight min-[480px]:inline">
                Peak<span className="text-gold">Spin</span>
              </span>
            </Link>
            <nav className="ml-auto flex items-center gap-0.5 text-sm text-white/75 sm:gap-1">
              {/* sve igre su u jednom padajućem izboru (više igara ne staje u red) */}
              <GamesMenu label={d.games} all={d.allGames} allHref={`/${lang}/#igre`} items={menuGames(lang)} />
              <NavLink className="rounded-md px-2.5 py-1.5 hover:bg-white/10 hover:text-white" activeClass="text-white" href={`/${lang}/contact/`}>
                {d.contact}
              </NavLink>
              <LangSwitch lang={lang} other={other} />
              <ThemeSwitch lang={lang} />
            </nav>
          </header>
        </div>
        <main className="flex-1">{children}</main>
        <VisitBeacon apiUrl={site.apiUrl} />
        <UpdateBanner lang={lang} />
        <footer className="mt-16 border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-white/60 sm:flex-row sm:items-center sm:px-6">
            <span>
              © {new Date().getFullYear()} {site.name}. {d.footer}
            </span>
            <nav className="flex flex-wrap gap-x-4 gap-y-1 sm:ml-auto">
              <Link className="hover:text-white" href={`/${lang}/privacy/`}>
                {d.nav.privacy}
              </Link>
              <Link className="hover:text-white" href={`/${lang}/terms/`}>
                {d.nav.terms}
              </Link>
              <Link className="hover:text-white" href={`/${lang}/delete-account/`}>
                {d.nav.deleteAccount}
              </Link>
              <Link className="hover:text-white" href={`/${lang}/contact/`}>
                {d.contact}
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
