import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

/**
 * Kartica igre na početnoj (3 u redu): gore prozor sa crtežom igre na blago obojenoj podlozi, ispod na tamnoj
 * kartici vrsta igre, ime, kratak opis i tri stavke. Boja igre je samo naglasak (prozor, tačke, link), da se lakše čita.
 */
export function GameCard({ href, accent, kind, title, text, points, more, art, style }: { href: string; accent: string; kind: string; title: string; text: string; points: string[]; more: string; art: ReactNode; style?: CSSProperties }) {
  return (
    <Link href={href} className="reveal group relative block hover:z-10" style={{ ...style, '--accent': accent } as CSSProperties}>
      <article className="game-card flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111a2f] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_22px_44px_-18px_#000]">
        <div className="game-card-art relative grid h-40 place-items-center overflow-hidden border-b border-white/[0.06]">{art}</div>
        <div className="flex flex-1 flex-col p-5">
          <span className="text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color: accent }}>
            {kind}
          </span>
          <h3 className="mt-1 text-xl font-extrabold tracking-tight">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-white/60">
            {points.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: accent }} aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold transition-[gap] group-hover:gap-2" style={{ color: accent }}>
            {more} →
          </span>
        </div>
      </article>
    </Link>
  );
}
