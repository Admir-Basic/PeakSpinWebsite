import { games } from './games';
import type { Lang } from './site';

/**
 * Sve igre jednim redom (meni "Igre" u zaglavlju i kartice na početnoj stranici).
 * `accent` = boja igre iz globals.css (svijetla, za tekst na tamnoj podlozi), `kind` = vrsta igre (mali natpis iznad imena).
 */
export type GameKey = 'peaks' | 'mahjong' | 'freecell' | 'spider' | 'blocks' | 'blockfit' | 'hexa' | 'kockice' | 'spin' | 'ludo' | 'five' | 'tictac';

interface GameMeta {
  key: GameKey;
  slug: string;
  icon: string;
  accent: string;
  kind: Record<Lang, string>;
}

export const GAME_LIST: readonly GameMeta[] = [
  { key: 'peaks', slug: 'peaks', icon: '🃏', accent: '#7fe0a8', kind: { bs: 'Karte', en: 'Cards' } },
  { key: 'mahjong', slug: 'mahjong', icon: '🀄', accent: '#ff9a6c', kind: { bs: 'Pločice', en: 'Tiles' } },
  { key: 'freecell', slug: 'freecell', icon: '♣️', accent: '#7fb6ff', kind: { bs: 'Karte', en: 'Cards' } },
  { key: 'spider', slug: 'spider', icon: '🕷️', accent: '#6fd3a4', kind: { bs: 'Karte', en: 'Cards' } },
  { key: 'blocks', slug: 'blocks', icon: '🧱', accent: '#8fa9f5', kind: { bs: 'Blokovi', en: 'Blocks' } },
  { key: 'blockfit', slug: 'blockfit', icon: '🧩', accent: '#f39a6b', kind: { bs: 'Blokovi', en: 'Blocks' } },
  { key: 'hexa', slug: 'hexa', icon: '🍯', accent: '#f2b632', kind: { bs: 'Slagalica', en: 'Puzzle' } },
  { key: 'kockice', slug: 'kockice', icon: '🎲', accent: '#f0a85a', kind: { bs: 'Kocke', en: 'Dice' } },
  { key: 'spin', slug: 'spin-yamb', icon: '🪁', accent: '#c3a2ee', kind: { bs: 'Rolne', en: 'Reels' } },
  { key: 'ludo', slug: 'ludo', icon: '♟️', accent: '#f27aa3', kind: { bs: 'Društvena igra', en: 'Board game' } },
  { key: 'five', slug: 'five', icon: '🔵', accent: '#1fa59a', kind: { bs: 'Strategija', en: 'Strategy' } },
  { key: 'tictac', slug: 'tictac', icon: '❌', accent: '#ff9d3b', kind: { bs: 'Strategija', en: 'Strategy' } },
];

export interface MenuGame {
  href: string;
  icon: string;
  accent: string;
  name: string;
  tagline: string;
}

/** Stavke menija "Igre" na jeziku stranice (ime i kratak opis iz tekstova stranica igara). */
export function menuGames(lang: Lang): MenuGame[] {
  const g = games[lang];
  return GAME_LIST.map((m) => ({ href: `/${lang}/${m.slug}/`, icon: m.icon, accent: m.accent, name: g[m.key].title, tagline: g[m.key].tagline }));
}
