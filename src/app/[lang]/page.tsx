import type { CSSProperties, ReactNode } from 'react';
import { FloatingDeco } from '@/components/deco';
import { GameCard } from '@/components/game-card';
import { DiceFan, FreeCellFan, MahjongFan, PeaksFan, SpiderFan } from '@/components/autoplay';
import { BlocksBoard } from '@/components/blocks';
import { BlockFitBoard } from '@/components/blockfit';
import { HexaBoard } from '@/components/hexa';
import { LudoBoard } from '@/components/ludo';
import { FiveBoard } from '@/components/five';
import { TictacBoard } from '@/components/tictac';
import { BrandMark } from '@/components/brand-mark';
import { Mascot } from '@/components/mascot';
import { Reels } from '@/components/reels';
import { StatCard } from '@/components/stat-card';
import { StoreButtons } from '@/components/store-buttons';
import { dict } from '@/lib/dict';
import { GAME_LIST, type GameKey } from '@/lib/game-list';
import { games } from '@/lib/games';
import { isLang } from '@/lib/site';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : 'bs';
  const d = dict[lang];
  const g = games[lang];
  // "Dvije igre. Jedan izazov." → drugi dio svjetluca
  const [first, ...rest] = d.heroTitle.split(/(?<=\.)\s/);
  // kartice igara: tekst iz dict.ts, crtež iz komponenti igara (lepeze se same igraju, table su umanjene)
  const fan = (el: ReactNode) => <div className="scale-[1.55]">{el}</div>;
  const card: Record<GameKey, { title: string; text: string; points: string[]; art: ReactNode }> = {
    peaks: { title: d.peaksTitle, text: d.peaksText, points: d.peaksPoints, art: fan(<PeaksFan />) },
    mahjong: { title: d.mahjongTitle, text: d.mahjongText, points: d.mahjongPoints, art: fan(<MahjongFan />) },
    freecell: { title: d.freecellTitle, text: d.freecellText, points: d.freecellPoints, art: fan(<FreeCellFan />) },
    spider: { title: d.spiderTitle, text: d.spiderText, points: d.spiderPoints, art: fan(<SpiderFan />) },
    blocks: { title: d.blocksTitle, text: d.blocksText, points: d.blocksPoints, art: <BlocksBoard compact className="h-28 w-auto" /> },
    blockfit: { title: d.blockfitTitle, text: d.blockfitText, points: d.blockfitPoints, art: <BlockFitBoard compact className="h-28 w-auto" /> },
    hexa: { title: d.hexaTitle, text: d.hexaText, points: d.hexaPoints, art: <HexaBoard compact className="h-32 w-auto" /> },
    kockice: { title: d.kockiceTitle, text: d.kockiceText, points: d.kockicePoints, art: fan(<DiceFan />) },
    spin: {
      title: d.spinTitle,
      text: d.spinText,
      points: d.spinPoints,
      art: (
        <div className="w-full px-4">
          <Reels labels={g.reels} compact autoPlay />
        </div>
      ),
    },
    ludo: { title: d.ludoTitle, text: d.ludoText, points: d.ludoPoints, art: <LudoBoard compact className="h-32 w-auto" /> },
    five: { title: d.fiveTitle, text: d.fiveText, points: d.fivePoints, art: <FiveBoard compact className="h-32 w-auto" /> },
    tictac: { title: d.tictacTitle, text: d.tictacText, points: d.tictacPoints, art: <TictacBoard compact className="h-32 w-auto" /> },
  };

  return (
    <>
      <section className="relative isolate">
        <FloatingDeco />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:pt-16">
          <div className="reveal in">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {first} {rest.length > 0 && <span className="shimmer">{rest.join(' ')}</span>}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">{d.heroText}</p>
            <StoreButtons getOn={d.getOn} soon={d.soon} />
          </div>
          <div className="relative flex justify-center pb-24 sm:pb-28">
            {/* znak bez kvadrata ikonice stoji mirno (dijelovi mu se miču sami), a zlatni sjaj se vrti iza njega */}
            <div className="relative">
              <div className="halo absolute inset-4 rounded-full bg-[conic-gradient(from_0deg,#ffcc3300,#ffcc3355,#7fe0a833,#c3a2ee44,#ffcc3300)] blur-2xl" aria-hidden />
              <BrandMark className="mark-shadow relative w-56 drop-shadow-[0_18px_30px_#000a] sm:w-72" />
            </div>
            {/* Vrhko šeta ispred znaka (odvojeno od njega): ode lijevo, skakuće, vrati se, pa skoči od radosti */}
            <div className="vrhko-stroll absolute right-2 bottom-0 sm:-right-4">
              {/* oblačić ide sa Vrhkom (ne skakuće i ne vrti se sa njim), a dok šeta ispod znaka sakrije se */}
              <div className="vrhko-say absolute -top-14 right-0 z-10">
                <div className="pop-in relative w-max max-w-40 rounded-2xl bg-paper px-3 py-2 text-sm font-bold text-[#1d2340] shadow-lg shadow-ink/25 ring-1 ring-[#1d2340]/10" style={{ animationDelay: '0.8s' }}>
                  {d.mascotHello}
                  <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-paper" aria-hidden />
                </div>
              </div>
              <div className="vrhko-hop">
                <Mascot size={130} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {d.stats.map(([n, label, icon], i) => (
            <StatCard key={label} value={Number(n)} label={label} icon={icon} style={delay(i * 90)} />
          ))}
        </div>

      </section>

      {/* igre: tri u redu, šira sekcija (dvanaest igara: 4 reda po 3) */}
      <section id="igre" className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6">
        <h2 className="reveal mb-5 text-2xl font-bold">{d.games}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAME_LIST.map((m, i) => {
            const c = card[m.key];
            return <GameCard key={m.key} href={`/${lang}/${m.slug}/`} accent={m.accent} kind={m.kind[lang]} title={c.title} text={c.text} points={c.points} more={g.more} art={c.art} style={delay((i % 3) * 90)} />;
          })}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <div className="reveal grid items-center gap-6 rounded-3xl border border-gold/25 keep-dark bg-gradient-to-br from-[#22396a] to-[#0f1830] p-6 md:grid-cols-[1fr_1.3fr]">
          <div className="flex items-end justify-center gap-1">
            {(['wave', 'talk', 'celebrate'] as const).map((p, i) => (
              <figure key={p} className="flex flex-col items-center">
                <Mascot pose={p} size={i === 1 ? 130 : 104} />
                <figcaption className="text-xs font-semibold text-white/60">{d.mascotPoses[i]}</figcaption>
              </figure>
            ))}
          </div>
          <div>
            <h2 className="text-2xl font-bold">
              {d.mascotTitle} <span aria-hidden>👋</span>
            </h2>
            <p className="mt-3 text-white/80">{d.mascotText}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <h2 className="reveal mb-5 text-2xl font-bold">{d.features}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.featureList.map(([icon, title, text], i) => (
            <div
              key={title}
              className="reveal group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-gold/40 hover:bg-white/[0.07]"
              style={delay((i % 3) * 90)}
            >
              <div className="text-2xl transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" aria-hidden>
                {icon}
              </div>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-white/70">{text}</p>
            </div>
          ))}
        </div>
        <p className="reveal mt-8 rounded-2xl border border-gold/30 bg-gold/5 p-4 text-sm text-white/80">{d.noMoney}</p>
      </section>
    </>
  );
}
