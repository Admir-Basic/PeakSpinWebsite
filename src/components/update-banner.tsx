'use client';

import { reloadNow, useUpdateWatch } from '@/lib/update-watch';
import type { Lang } from '@/lib/site';

const TEXT = {
  bs: { title: 'Stigla je nova verzija stranice', hint: 'Osvježi kad završiš, da vidiš novosti.', reload: 'Osvježi', close: 'Zatvori' },
  en: { title: 'A new version of the site is here', hint: 'Reload when you are done to see what is new.', reload: 'Reload', close: 'Close' },
};

/** Nova verzija dok se nešto radi (npr. piše u kontakt formi): plutajuća traka dole sa Osvježi. Inače se stranica osvježi sama. */
export function UpdateBanner({ lang }: { lang: Lang }) {
  const { busy, dismiss } = useUpdateWatch();
  if (!busy) return null;
  const t = TEXT[lang];
  return (
    <div role="status" aria-live="polite" className="update-pop fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
      <div className="flex w-full max-w-md items-center gap-3 rounded-2xl border border-gold/40 keep-dark bg-[#141a33]/95 px-4 py-3 text-sm shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/15 text-lg">
          ✨
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-white">{t.title}</p>
          <p className="text-white/60">{t.hint}</p>
        </div>
        <button type="button" onClick={reloadNow} className="shrink-0 rounded-full bg-gold px-4 py-2 font-bold text-[#1a1300] hover:brightness-110">
          {t.reload}
        </button>
        <button type="button" onClick={dismiss} aria-label={t.close} className="-mr-1 shrink-0 rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white">
          ✕
        </button>
      </div>
    </div>
  );
}
