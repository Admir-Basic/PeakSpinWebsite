/**
 * Tabla padajućih blokova (SVG) kao u aplikaciji (`app/src/games/blocks/BlocksBoard.tsx`): 9 × 18 polja,
 * kocke u stilu "kamen", desno Čuvaj i tri sljedeća komada. Komad I pada polje po polje u bunar, obriše
 * četiri reda odjednom (+800), gornji dio padne, pa redovi izađu odozdo (CSS `bl-*` u globals.css).
 * `compact` = samo donjih 7 redova, bez bočne trake (kartica na početnoj).
 */
const S = 10;
const COLS = 9;
const ROWS = 18;

/** Naše boje kocki, kao `BLOCK_COLORS` u aplikaciji. */
export const COLORS: Record<string, string> = { I: '#4f8fd6', O: '#e3b23c', T: '#9b5dd0', S: '#5f9a6e', Z: '#d65a6e', J: '#5c6f94', L: '#e8874a' };

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))));
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Jedna kocka: svjetlo gore, sjena dole. */
export function Cell({ x, y, k, s = S }: { x: number; y: number; k: string; s?: number }) {
  const c = COLORS[k]!;
  const r = s * 0.2;
  return (
    <g>
      <rect x={x + 0.5} y={y + 1} width={s - 1} height={s - 1.25} rx={r} fill={shade(c, -0.42)} />
      <rect x={x + 0.5} y={y + 0.5} width={s - 1} height={s - 1.75} rx={r} fill={c} />
      <rect x={x + 0.5} y={y + 0.5} width={s - 1} height={s * 0.36} rx={r} fill="#fff" opacity={0.2} />
    </g>
  );
}

/** Red po red (indeks reda → 9 znakova); kolona 8 je bunar za komad I. */
const UPPER: [number, string][] = [
  [10, 'I........'],
  [11, 'I........'],
  [12, 'I..T..OO.'],
  [13, 'I.TTT.OO.'],
];
const BOTTOM: [number, string][] = [
  [14, 'LJJZZSSL.'],
  [15, 'LJZZSSLL.'],
  [16, 'LLJOOTTT.'],
  [17, 'JJJOOZTT.'],
];

const cells = (rows: [number, string][]) =>
  rows.flatMap(([y, row]) => [...row].map((k, x) => (k === '.' ? null : <Cell key={`${x},${y}`} x={x * S} y={y * S} k={k} />)));

/** Mali komad u bočnoj traci, centriran oko (cx, cy). */
function Mini({ cells: c, k, cx, cy }: { cells: [number, number][]; k: string; cx: number; cy: number }) {
  const s = 6;
  const w = (Math.max(...c.map(([x]) => x)) + 1) * s;
  const h = (Math.max(...c.map(([, y]) => y)) + 1) * s;
  return (
    <g>
      {c.map(([x, y]) => (
        <Cell key={`${x},${y}`} x={cx - w / 2 + x * s} y={cy - h / 2 + y * s} k={k} s={s} />
      ))}
    </g>
  );
}

export function BlocksBoard({ compact = false, labels, className = '' }: { compact?: boolean; labels?: { hold: string; next: string }; className?: string }) {
  const W = COLS * S;
  const H = ROWS * S;
  const top = compact ? 11 * S : 0;
  return (
    <svg viewBox={`0 ${top} ${compact ? W : W + 44} ${H - top}`} className={className} aria-hidden>
      <rect x={0} y={0} width={W} height={H} rx={3} fill="#0b1424" />
      <g stroke="#fff" strokeOpacity={0.05} strokeWidth={0.5}>
        {Array.from({ length: COLS - 1 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * S} y1={0} x2={(i + 1) * S} y2={H} />
        ))}
        {Array.from({ length: ROWS - 1 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={(i + 1) * S} x2={W} y2={(i + 1) * S} />
        ))}
      </g>

      <g className="bl-drop">{cells(UPPER)}</g>
      <g className="bl-clear">{cells(BOTTOM)}</g>

      {/* senka pokazuje gdje će komad pasti */}
      <g className="bl-ghost" fill="none" stroke={COLORS.I} strokeWidth={1}>
        {[14, 15, 16, 17].map((y) => (
          <rect key={y} x={8 * S + 1} y={y * S + 1} width={S - 2} height={S - 2} rx={2} />
        ))}
      </g>
      <g className="bl-fall">
        {[14, 15, 16, 17].map((y) => (
          <Cell key={y} x={8 * S} y={y * S} k="I" />
        ))}
      </g>
      <rect className="bl-flash" x={0} y={14 * S} width={W} height={4 * S} fill="#fff" />
      <text className="bl-pop" x={W / 2} y={13 * S + 4} textAnchor="middle" fontSize={compact ? 16 : 13} fontWeight={900} fill="#ffcc33" stroke="#0b1424" strokeWidth={0.8} paintOrder="stroke">
        +800
      </text>

      {!compact && (
        <g fontSize={6} fontWeight={700} fill="#ffffff99" textAnchor="middle" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          <text x={W + 24} y={8}>
            {labels?.hold}
          </text>
          <rect x={W + 7} y={11} width={34} height={24} rx={3} fill="#0b1424" />
          <Mini cells={[[1, 0], [0, 1], [1, 1], [2, 1]]} k="T" cx={W + 24} cy={23} />
          <text x={W + 24} y={48}>
            {labels?.next}
          </text>
          <rect x={W + 7} y={51} width={34} height={80} rx={3} fill="#0b1424" />
          <Mini cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} k="O" cx={W + 24} cy={65} />
          <Mini cells={[[1, 0], [2, 0], [0, 1], [1, 1]]} k="S" cx={W + 24} cy={91} />
          <Mini cells={[[2, 0], [0, 1], [1, 1], [2, 1]]} k="L" cx={W + 24} cy={117} />
        </g>
      )}
    </svg>
  );
}
