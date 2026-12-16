import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { CampaignSection } from '@/components/campaign-section';
import { FloatingDeco } from '@/components/deco';
import { FiveBoard } from '@/components/five';
import { StoreButtons } from '@/components/store-buttons';
import { dict } from '@/lib/dict';
import { games } from '@/lib/games';
import { isLang } from '@/lib/site';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export async function generateMetadata({ params }: PageProps<'/[lang]/five'>): Promise<Metadata> {
  const { lang } = await params;
  const g = games[isLang(lang) ? lang : 'bs'].five;
  return { title: g.title, description: `${g.tagline} ${g.intro}`, alternates: { languages: { bs: '/bs/five/', en: '/en/five/' } } };
}

/** Pet u nizu (PLAN A18.3): tabla koja raste, kako se igra, pravila, rang lista, prepreke kampanje, kampanja, medalje i načini igre. */
export default async function FivePage({ params }: PageProps<'/[lang]/five'>) {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : 'bs';
  const d = dict[lang];
  const all = games[lang];
  const g = all.five;

  return (
    <>
      <section className="relative isolate">
        <FloatingDeco game="five" />
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6">
          <Link href={`/${lang}/`} className="text-sm text-white/60 transition hover:text-white">
            ← {all.back}
          </Link>
          <div className="reveal in mt-4 grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
            <div>
              <h1 className="text-5xl font-extrabold tracking-tight">
                <span className="text-five">{g.title}</span>
              </h1>
              <p className="mt-3 text-xl font-semibold text-white/90">{g.tagline}</p>
              <p className="mt-4 max-w-xl text-white/75">{g.intro}</p>
              <StoreButtons getOn={d.getOn} soon={d.soon} />
            </div>
            <div className="reveal rounded-3xl keep-dark bg-gradient-to-br from-[#1fa59a] via-[#14456e] to-[#0a1430] p-5 shadow-2xl shadow-black/50" style={delay(150)}>
              <FiveBoard className="mx-auto h-80 w-auto max-w-full sm:h-96" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="reveal mb-6 text-3xl font-bold">{all.howTo}</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {g.steps.map(([n, title, text], i) => (
            <li key={n} className="reveal lift rounded-2xl border border-white/10 bg-white/[0.04] p-5" style={delay(i * 100)}>
              <span className="grid size-10 place-items-center rounded-full bg-five/20 text-lg font-extrabold text-five">{n}</span>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm text-white/70">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <h2 className="reveal text-2xl font-bold">{g.rulesTitle}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {g.rules.map(([icon, text], i) => (
            <li key={text} className="reveal flex gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-white/85" style={delay((i % 2) * 100)}>
              <span className="text-xl" aria-hidden>
                {icon}
              </span>
              {text}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="reveal grid gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold">{g.scoringTitle}</h2>
            <p className="mt-2 text-white/65">{g.scoringIntro}</p>
            <table className="mt-3 w-full text-left">
              <tbody>
                {g.scoring.map(([what, pts]) => (
                  <tr key={what} className="border-b border-white/10 last:border-0">
                    <td className="py-2 font-bold">{what}</td>
                    <td className="py-2 text-right text-gold">{pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="grid content-center gap-3">
            {g.scoringNotes.map(([icon, n], i) => (
              <li key={n} className="reveal flex gap-3 rounded-xl bg-black/25 p-3 text-white/85" style={delay(i * 100)}>
                <span className="text-xl" aria-hidden>
                  {icon}
                </span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <h2 className="reveal text-2xl font-bold">{g.obstaclesTitle}</h2>
        <p className="reveal mt-2 max-w-2xl text-white/65">{g.obstaclesNote}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {g.obstacles.map(([icon, title, text], i) => (
            <div key={title} className="reveal lift group rounded-2xl border border-white/10 bg-white/[0.04] p-4" style={delay((i % 3) * 80)}>
              <div className="grid size-12 place-items-center rounded-xl bg-black/30 text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" aria-hidden>
                {icon}
              </div>
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <CampaignSection game="five" lang={lang} accent="#1fa59a" />

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <h2 className="reveal text-2xl font-bold">{g.medalsTitle}</h2>
        <p className="reveal mt-2 max-w-2xl text-white/65">{g.medalsNote}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {g.medals.map(([icon, title, text], i) => (
            <div key={title} className="reveal lift group flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4" style={delay((i % 2) * 80)}>
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-five/15 text-2xl transition-transform duration-300 group-hover:scale-110" aria-hidden>
                {icon}
              </div>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-white/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <h2 className="reveal mb-5 text-2xl font-bold">{all.ways}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {g.waysList.map(([icon, title, text], i) => (
            <div key={title} className="reveal lift rounded-2xl border border-white/10 bg-white/[0.04] p-5" style={delay((i % 2) * 100)}>
              <div className="bob inline-block text-3xl" style={{ animationDelay: `${i * 0.4}s` }} aria-hidden>
                {icon}
              </div>
              <h3 className="mt-2 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-white/70">{text}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          <Link href={`/${lang}/ludo/`} className="inline-flex items-center gap-2 rounded-xl border border-ludo/40 px-5 py-3 font-bold text-ludo transition hover:gap-3 hover:bg-ludo/10">
            {all.ludo.title} →
          </Link>
          <Link href={`/${lang}/hexa/`} className="inline-flex items-center gap-2 rounded-xl border border-hexa/40 px-5 py-3 font-bold text-hexa transition hover:gap-3 hover:bg-hexa/10">
            {all.hexa.title} →
          </Link>
          <Link href={`/${lang}/tictac/`} className="inline-flex items-center gap-2 rounded-xl border border-tictac/40 px-5 py-3 font-bold text-tictac transition hover:gap-3 hover:bg-tictac/10">
            {all.tictac.title} →
          </Link>
        </div>
      </section>
    </>
  );
}
