'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { MenuGame } from '@/lib/game-list';

/**
 * Dugme "Igre" u zaglavlju sa padajućim izborom svih igara (mreža sa tri kolone ispod zaglavlja, preko cijele širine).
 * Otvara se klikom (na računaru i kad miš pređe preko dugmeta), zatvara klikom van, tipkom Esc i promjenom stranice.
 */
export function GamesMenu({ label, all, allHref, items }: { label: string; all: string; allHref: string; items: MenuGame[] }) {
  const path = usePathname() ?? '';
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const current = items.find((g) => path.startsWith(g.href.replace(/\/$/, '')));

  // nova stranica: zatvori meni (u renderu, bez efekta)
  const [seenPath, setSeenPath] = useState(path);
  if (seenPath !== path) {
    setSeenPath(path);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // miš: otvori kad pređe preko dugmeta, zatvori malo poslije kad izađe iz dugmeta i panela
  const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hoverAt = useRef(0);
  const enter = () => {
    clearTimeout(hoverTimer.current);
    if (fine() && !open) {
      hoverAt.current = Date.now();
      setOpen(true);
    }
  };
  // klik odmah poslije otvaranja mišem (miš je došao na dugme pa kliknuo) ostavlja meni otvoren
  const toggle = () => setOpen((o) => (o && Date.now() - hoverAt.current < 600 ? true : !o));
  const leave = () => {
    clearTimeout(hoverTimer.current);
    if (fine()) hoverTimer.current = setTimeout(() => setOpen(false), 220);
  };

  return (
    <div ref={root} onPointerEnter={enter} onPointerLeave={leave}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={toggle}
        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-semibold whitespace-nowrap transition hover:bg-white/10 ${open || current ? 'bg-white/10 text-white' : 'text-white/85'}`}
        style={current ? ({ boxShadow: `inset 0 -2px 0 ${current.accent}` } as CSSProperties) : undefined}
      >
        {current && (
          <span className="hidden sm:inline" aria-hidden>
            {current.icon}
          </span>
        )}
        {current ? <span className="hidden sm:inline">{current.name}</span> : null}
        <span className={current ? 'sm:hidden' : ''}>{label}</span>
        <svg viewBox="0 0 12 12" className={`size-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* panel ispod cijelog zaglavlja (zaglavlje je sticky, pa je ono okvir za absolute) */}
      <div className={`absolute inset-x-0 top-full transition duration-150 ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
        <div className="border-b border-white/10 bg-[#0d1428] shadow-2xl shadow-black/70">
          <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 sm:py-5">
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2">
              {items.map((g) => {
                const on = g === current;
                return (
                  <li key={g.href}>
                    <Link
                      href={g.href}
                      aria-current={on ? 'page' : undefined}
                      className={`group flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/[0.07] sm:p-2.5 ${on ? 'bg-white/[0.07]' : ''}`}
                    >
                      <span
                        className="grid size-10 shrink-0 place-items-center rounded-lg text-xl transition-transform group-hover:scale-105"
                        style={{ background: `${g.accent}1f`, boxShadow: `inset 0 0 0 1px ${g.accent}40` }}
                        aria-hidden
                      >
                        {g.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-white">{g.name}</span>
                        <span className="hidden truncate text-xs text-white/55 sm:block">{g.tagline}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex justify-end border-t border-white/10 pt-3">
              <Link href={allHref} className="text-sm font-semibold text-white/70 transition hover:text-white">
                {all} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
