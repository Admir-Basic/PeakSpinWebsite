/**
 * Početna adresa `/`: jezik po browseru (bs za bs/hr/sr, inače en).
 * Statični export je `out/index.html`, pa radi na svakom hostingu; bez JavaScripta ostaju dva linka.
 * Bez meta refresha (2026-12-16): Slack, Facebook i ostali bi ga pratili na /bs/ i pregled linka `/` ne bi bio ovaj.
 */
import Link from 'next/link';

const PICK_LANG = `location.replace(['bs','hr','sr','sh'].indexOf((navigator.language||'bs').slice(0,2).toLowerCase())>=0?'/bs/':'/en/')`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PICK_LANG }} />
      <p>
        <Link href="/bs/" style={{ color: '#ffcc33' }}>
          PeakSpin (bosanski)
        </Link>{' '}
        ·{' '}
        <Link href="/en/" style={{ color: '#ffcc33' }}>
          PeakSpin (English)
        </Link>
      </p>
    </>
  );
}
