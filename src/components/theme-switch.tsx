'use client';

import { useEffect, useState } from 'react';

/** Skripta u <head>: tema prije prvog crtanja (izbor iz localStorage, inače sistem), da stranica ne trepne. */
export const THEME_SCRIPT =
  "try{var t=localStorage.getItem('theme');if(t==='light'||(t!=='dark'&&matchMedia('(prefers-color-scheme: light)').matches))document.documentElement.classList.add('light')}catch(e){}";

const TEXT = {
  bs: { light: 'Svijetla tema', dark: 'Tamna tema' },
  en: { light: 'Light theme', dark: 'Dark theme' },
};

/** Dugme sunce / mjesec u zaglavlju: prebaci svijetlu i tamnu temu i zapamti izbor. */
export function ThemeSwitch({ lang }: { lang: 'bs' | 'en' }) {
  const [light, setLight] = useState<boolean | null>(null);
  useEffect(() => {
    // stanje koje je skripta u <head> već postavila; čita se tek u browseru
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLight(document.documentElement.classList.contains('light'));
    // dok korisnik nije izabrao, prati promjenu teme sistema
    const mq = matchMedia('(prefers-color-scheme: light)');
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {}
      if (saved) return;
      document.documentElement.classList.toggle('light', mq.matches);
      setLight(mq.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const toggle = () => {
    const next = !document.documentElement.classList.contains('light');
    document.documentElement.classList.toggle('light', next);
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark');
    } catch {}
    setLight(next);
  };
  const label = light ? TEXT[lang].dark : TEXT[lang].light;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-md border border-white/20 hover:bg-white/10 hover:text-white"
    >
      {light ? (
        // mjesec: prebaci na tamnu
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        </svg>
      ) : (
        // sunce: prebaci na svijetlu (i prije nego što se zna tema)
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}
