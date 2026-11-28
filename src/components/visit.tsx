'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Brojanje posjeta (statistika u dashboardu): pri svakoj stranici šalje put i odakle je posjetilac došao.
 * Bez kolačića i bez ičega u pregledniku; server ne čuva IP (vidi politiku privatnosti). "Do Not Track" i
 * "Global Privacy Control" isključuju brojanje.
 */
/** ista stranica dvaput za redom u 2 s (React u razvoju pokrene efekat dvaput) se broji jednom */
let last = { path: '', at: 0 };

export function VisitBeacon({ apiUrl }: { apiUrl: string }) {
  const path = usePathname();
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return;
    if (last.path === path && Date.now() - last.at < 2000) return;
    last = { path, at: Date.now() };
    const body = JSON.stringify({ path, ref: document.referrer || undefined });
    try {
      // text/plain = bez CORS "preflight" zahtjeva
      if (!nav.sendBeacon?.(`${apiUrl}/web/hit`, new Blob([body], { type: 'text/plain' })))
        void fetch(`${apiUrl}/web/hit`, { method: 'POST', body, keepalive: true, headers: { 'content-type': 'text/plain' } }).catch(() => {});
    } catch {
      /* statistika nije bitna za stranicu */
    }
  }, [path, apiUrl]);
  return null;
}
