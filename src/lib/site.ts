/**
 * Podaci o stranici (2026-12-15: produkcija na peakspin.spillthegames.com, usluga fizičkog lica iz BiH).
 * Uslovi i privatnost nisu pregledani kod pravnika.
 */
export const site = {
  name: 'PeakSpin',
  /** javna adresa stranice (za slike pri dijeljenju linka) */
  url: 'https://peakspin.spillthegames.com',
  /** kontakt za podršku i zahtjeve za brisanje podataka */
  contactEmail: 'support@spillthegames.com',
  /** REST adresa backenda (kontakt forma šalje na `${apiUrl}/contact`); u produkciji je daje build (Dockerfile, NEXT_PUBLIC_API_URL) */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:2568',
  /** ko pruža uslugu (firma ili fizičko lice) */
  operator: 'Admir Bašić',
  /** država čije pravo važi (bs u genitivu: "pravo države …") */
  country: { bs: 'Bosne i Hercegovine', en: 'Bosnia and Herzegovina' },
  /** pružalac hostinga servera (politika privatnosti) */
  hosting: { bs: 'Contabo GmbH, Njemačka (server u EU)', en: 'Contabo GmbH, Germany (server in the EU)' },
  /** datum zadnje izmjene uslova i privatnosti */
  updated: '2026-12-15',
  /** linkovi na store kad aplikacija bude objavljena (null = "uskoro") */
  playStoreUrl: null as string | null,
  appStoreUrl: null as string | null,
};

export const LANGS = ['bs', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);
