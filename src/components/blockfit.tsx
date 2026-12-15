/**
 * Tabla Slagalice (SVG) kao u aplikaciji (`app/src/games/blockfit/BlockFitArt.tsx`): 8 × 8 polja, "slatke"
 * kocke sa znakom po boji, ispod ladica sa tri komada. Srednji komad uleti iz ladice na mjesto sa sjenom,
 * red i kolona bljesnu i nestanu (+40), pa se tabla vrati (CSS `bf-*` u globals.css).
 * `compact` = samo tabla (kartica na početnoj).
 */
const S = 10;
const N = 8;

/** Boje i znakovi kocki, kao `BF_COLORS` i `SYMBOLS` u aplikaciji. */
const COLORS: Record<string, string> = { '1': '#e0565f', '2': '#ee8a3c', '3': '#4cb877', '4': '#4a8fe0', '5': '#9a66d6', '6': '#f2bd2c', '7': '#2fb5a8' };
const SYMBOLS: Record<string, string> = {
  '1': 'M50 82 C20 60 12 44 22 30 C32 18 46 22 50 34 C54 22 68 18 78 30 C88 44 80 60 50 82 Z',
  '2': 'M50 14 L80 50 L50 86 L20 50 Z',
  '3': 'M50 16 a16 16 0 1 1 -1 0 Z M30 40 a16 16 0 1 1 -1 0 Z M70 40 a16 16 0 1 1 -1 0 Z M44 52 L56 52 L62 84 L38 84 Z',
  '4': 'M50 14 C66 34 84 46 80 62 C76 76 60 76 54 66 L60 86 L40 86 L46 66 C40 76 24 76 20 62 C16 46 34 34 50 14 Z',
  '5': 'M50 16 L84 80 L16 80 Z',
  '6': 'M50 12 L61 38 L89 40 L67 58 L74 86 L50 71 L26 86 L33 58 L11 40 L39 38 Z',
  '7': 'M50 16 L84 80 L16 80 Z',
};

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))));
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Jedna kocka: tamnije tijelo, svjetlije lice, odsjaj gore i znak boje. */
export function Cell({ x, y, k, s = S }: { x: number; y: number; k: string; s?: number }) {
  const c = COLORS[k]!;
  const r = s * 0.24;
  const p = s * 0.04;
  return (
    <g>
      <rect x={x + p} y={y + p + s * 0.04} width={s - 2 * p} height={s - 2 * p} rx={r} fill="#00000038" />
      <rect x={x + p} y={y + p} width={s - 2 * p} height={s - 2 * p} rx={r} fill={shade(c, -0.32)} />
      <rect x={x + p} y={y + p} width={s - 2 * p} height={s - 2 * p - s * 0.07} rx={r} fill={shade(c, 0.1)} />
      <rect x={x + s * 0.18} y={y + s * 0.1} width={s * 0.64} height={s * 0.16} rx={s * 0.08} fill="#fff" opacity={0.33} />
      <path d={SYMBOLS[k]} fill={shade(c, -0.22)} transform={`translate(${x + s * 0.25} ${y + s * 0.28}) scale(${s / 200})`} />
      <path d={SYMBOLS[k]} fill={shade(c, 0.3)} transform={`translate(${x + s * 0.25} ${y + s * 0.25}) scale(${s / 200})`} />
    </g>
  );
}

/** Tabla odozgo; red 5 i kolona 6 čekaju komad (5,5), (6,5), (6,6). */
const ROWS = ['3...1.4.', '33..1.4.', '.2..5.6.', '.22.5.67', '7...5.1.', '24137..2', '1.2.3...', '1122.354'];
const ROW = 5;
const COL = 6;
/** komad iz ladice (ugao od tri kocke) i gdje pada */
const PIECE: [number, number][] = [
  [0, 0],
  [1, 0],
  [1, 1],
];
const PX = 5;
const PY = 5;

const all = ROWS.flatMap((row, y) => [...row].map((k, x) => ({ x, y, k }))).filter((c) => c.k !== '.');
const clears = (c: { x: number; y: number }) => c.y === ROW || c.x === COL;

export function BlockFitBoard({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const W = N * S;
  const trayY = W + 6;
  const H = compact ? W : W + 30;
  // ladica: tri mjesta ispod table, srednji komad je onaj koji leti
  const slot = (i: number) => 3 + i * 25.3;
  return (
    <svg viewBox={`-2 -2 ${W + 4} ${H + 4}`} className={className} aria-hidden>
      <rect x={-1} y={-1} width={W + 2} height={W + 2} rx={4} fill="#0b1424" stroke="#ffffff22" strokeWidth={0.6} />
      {Array.from({ length: N * N }, (_, i) => (
        <rect key={i} x={(i % N) * S + 0.8} y={Math.floor(i / N) * S + 0.8} width={S - 1.6} height={S - 1.6} rx={2} fill="#ffffff0d" />
      ))}

      <g>
        {all.filter((c) => !clears(c)).map((c) => (
          <Cell key={`${c.x},${c.y}`} x={c.x * S} y={c.y * S} k={c.k} />
        ))}
      </g>
      <g className="bf-clear">
        {all.filter(clears).map((c) => (
          <Cell key={`${c.x},${c.y}`} x={c.x * S} y={c.y * S} k={c.k} />
        ))}
      </g>

      {/* sjena gdje komad pada i zlatni okvir linija koje će nestati */}
      <g className="bf-ghost">
        {PIECE.map(([dx, dy]) => (
          <rect key={`${dx},${dy}`} x={(PX + dx) * S + 1} y={(PY + dy) * S + 1} width={S - 2} height={S - 2} rx={2.4} fill={COLORS['5']} opacity={0.45} />
        ))}
        <rect x={0.4} y={ROW * S + 0.4} width={W - 0.8} height={S - 0.8} rx={2.5} fill="none" stroke="#ffcc33" strokeWidth={0.8} />
        <rect x={COL * S + 0.4} y={0.4} width={S - 0.8} height={W - 0.8} rx={2.5} fill="none" stroke="#ffcc33" strokeWidth={0.8} />
      </g>

      <g className="bf-move">
        {PIECE.map(([dx, dy]) => (
          <Cell key={`${dx},${dy}`} x={(PX + dx) * S} y={(PY + dy) * S} k="5" />
        ))}
      </g>

      <g className="bf-flash" fill="#fff">
        <rect x={0} y={ROW * S} width={W} height={S} rx={2} />
        <rect x={COL * S} y={0} width={S} height={W} rx={2} />
      </g>
      <text className="bf-pop" x={W / 2 - 8} y={ROW * S - 3} textAnchor="middle" fontSize={compact ? 13 : 10} fontWeight={900} fill="#ffcc33" stroke="#0b1424" strokeWidth={0.8} paintOrder="stroke">
        +40
      </text>

      {!compact && (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={slot(i)} y={trayY} width={22} height={24} rx={4} fill="#0b102255" stroke="#ffffff2e" strokeWidth={0.5} />
          ))}
          {[0, 1, 2].map((x) => (
            <Cell key={`a${x}`} x={slot(0) + 2.5 + x * 5.7} y={trayY + 9} k="4" s={5.7} />
          ))}
          {[0, 1].flatMap((x) => [0, 1].map((y) => <Cell key={`c${x}${y}`} x={slot(2) + 5.3 + x * 5.7} y={trayY + 6.3 + y * 5.7} k="6" s={5.7} />))}
        </g>
      )}
    </svg>
  );
}
