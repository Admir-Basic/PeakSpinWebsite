/**
 * Saće (SVG): šestouglovi šiljkom gore, tabla poluprečnika 3 (37 ćelija u redovima 4, 5, 6, 7, 6, 5, 4; u igri je
 * saće od 61 ćelije). Obojene ćelije su sjajne sa malim znakom, prazne su tamni vosak sa zlatnim rubom; jedna ćelija
 * je med, na jednoj raste cvijet. Srednji komad iz ladice (tri šestougla ukoso) uleti na mjesto sa sjenom, kosi
 * red (\) bljesne i nestane (+17), pa se saće vrati (CSS `hx-*` u globals.css). Oko table leti pčelica.
 * `compact` = samo saće (kartica na početnoj).
 */
const S = 10;
const R = 3;
const SQ3 = Math.sqrt(3);
/** centar table u viewBoxu */
const CX = 68;
const CY = 62;
const W = 136;

/** Boje i znakovi ćelija (sjajne boje, svaka sa svojim znakom); `h` = med. */
const COLORS: Record<string, string> = { '1': '#ef5a6f', '2': '#f28a2e', '3': '#58c46e', '4': '#4a9be8', '5': '#a06ae0', '6': '#f2b632', '7': '#2fbfae', h: '#f5a623' };
const SYMBOLS: Record<string, string> = {
  '1': 'M50 82 C20 60 12 44 22 30 C32 18 46 22 50 34 C54 22 68 18 78 30 C88 44 80 60 50 82 Z',
  '2': 'M50 14 L80 50 L50 86 L20 50 Z',
  '3': 'M50 16 a16 16 0 1 1 -1 0 Z M30 40 a16 16 0 1 1 -1 0 Z M70 40 a16 16 0 1 1 -1 0 Z M44 52 L56 52 L62 84 L38 84 Z',
  '4': 'M50 12 C62 32 78 46 78 62 A28 28 0 0 1 22 62 C22 46 38 32 50 12 Z',
  '5': 'M50 12 L61 38 L89 40 L67 58 L74 86 L50 71 L26 86 L33 58 L11 40 L39 38 Z',
  '6': 'M50 16 a14 14 0 1 1 -1 0 Z M20 40 a14 14 0 1 1 -1 0 Z M80 40 a14 14 0 1 1 -1 0 Z M32 74 a14 14 0 1 1 -1 0 Z M68 74 a14 14 0 1 1 -1 0 Z M50 36 a14 14 0 1 1 -1 0 Z',
  '7': 'M50 16 L84 80 L16 80 Z',
  h: 'M50 8 C64 30 80 46 80 62 A30 30 0 0 1 20 62 C20 46 36 30 50 8 Z',
};

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))));
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Tjemena šestougla šiljkom gore (centar, poluprečnik do tjemena). */
export function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = ((60 * i - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
}

/** Aksijalne koordinate (q, r) → centar ćelije (šiljak gore, `s` = poluprečnik ćelije). */
export function hexXY(q: number, r: number, s = S): [number, number] {
  return [s * SQ3 * (q + r / 2), s * 1.5 * r];
}

/** Jedna obojena ćelija: sjena, tamnije tijelo, svjetlije lice, odsjaj i znak boje (zaobljeni uglovi kroz stroke). */
export function HexCell({ cx, cy, k, s = S }: { cx: number; cy: number; k: string; s?: number }) {
  const c = COLORS[k] ?? COLORS['6']!;
  const round = { strokeWidth: s * 0.14, strokeLinejoin: 'round' as const };
  const m = s * 0.0082;
  return (
    <g>
      <polygon points={hexPoints(cx, cy + s * 0.09, s * 0.84)} fill="#00000045" stroke="#00000045" {...round} />
      <polygon points={hexPoints(cx, cy, s * 0.84)} fill={shade(c, -0.36)} stroke={shade(c, -0.36)} {...round} />
      <polygon points={hexPoints(cx, cy - s * 0.07, s * 0.74)} fill={shade(c, 0.08)} stroke={shade(c, 0.08)} {...round} />
      <ellipse cx={cx - s * 0.12} cy={cy - s * 0.5} rx={s * 0.34} ry={s * 0.1} fill="#fff" opacity={0.38} transform={`rotate(-14 ${cx} ${cy})`} />
      <path d={SYMBOLS[k] ?? SYMBOLS['6']} fill={shade(c, -0.24)} transform={`translate(${cx - 50 * m} ${cy - 50 * m - s * 0.02}) scale(${m})`} />
      <path d={SYMBOLS[k] ?? SYMBOLS['6']} fill={shade(c, k === 'h' ? 0.55 : 0.32)} transform={`translate(${cx - 50 * m} ${cy - 50 * m - s * 0.08}) scale(${m})`} />
    </g>
  );
}

/** Prazna ćelija: tamni vosak sa zlatnim rubom. */
function WaxCell({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <polygon points={hexPoints(cx, cy, S * 0.88)} fill="#2a1806" stroke="#c98d1e" strokeWidth={0.7} strokeLinejoin="round" />
      <polygon points={hexPoints(cx, cy + 0.8, S * 0.62)} fill="#3b230a" opacity={0.75} />
    </g>
  );
}

/** Cvijet (prepreka iz kampanje) na praznom polju. */
function Flower({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const a = ((72 * i - 90) * Math.PI) / 180;
        return <circle key={i} cx={cx + Math.cos(a) * 2.6} cy={cy + Math.sin(a) * 2.6} r={2.2} fill="#f48fb1" stroke="#c2185b55" strokeWidth={0.3} />;
      })}
      <circle cx={cx} cy={cy} r={1.7} fill="#ffd54a" />
    </g>
  );
}

/** Pčelica koja leti oko saća. */
function Bee({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="hx-bee">
        <path d="M-3 -3 Q-9 -15 -1 -10 Z" fill="#e6f6ff" stroke="#9cc9e6" strokeWidth={0.5} opacity={0.9} className="hx-wing" />
        <path d="M1 -3 Q7 -15 3 -9 Z" fill="#e6f6ff" stroke="#9cc9e6" strokeWidth={0.5} opacity={0.9} className="hx-wing" />
        <ellipse cx={0} cy={0} rx={7} ry={5} fill="#ffd23f" stroke="#3a2a10" strokeWidth={0.6} />
        <path d="M-2 -4.8 L-2 4.8 M2 -4.8 L2 4.8" stroke="#3a2a10" strokeWidth={1.6} />
        <path d="M-7 0 L-9.5 0" stroke="#3a2a10" strokeWidth={1} strokeLinecap="round" />
        <circle cx={4.2} cy={-1} r={0.9} fill="#3a2a10" />
        <path d="M5 -4 Q6 -7 8 -7.5" stroke="#3a2a10" strokeWidth={0.5} fill="none" />
      </g>
    </g>
  );
}

/** Saće po redovima r = −3…3; znak po ćeliji od q = max(−3, −3 − r): `.` prazno, `f` cvijet, `h` med, broj = boja. */
const ROWS = ['41.6', '.25.h', '3...7.', '.14.6.2', '5.f.3.', '.6.71', '2.45'];
/** kosi red (\) koji nestaje: q = 0 */
const LINE_Q = 0;
/** komad iz ladice: tri šestougla ukoso, pada na (0, −1), (0, 0), (0, 1) */
const PIECE: [number, number][] = [
  [0, -1],
  [0, 0],
  [0, 1],
];
const PIECE_K = '2';

const CELLS = ROWS.flatMap((row, i) => {
  const r = i - R;
  const q0 = Math.max(-R, -R - r);
  return [...row].map((k, j) => ({ q: q0 + j, r, k }));
});
const at = (q: number, r: number): [number, number] => {
  const [x, y] = hexXY(q, r);
  return [CX + x, CY + y];
};
const onLine = (c: { q: number }) => c.q === LINE_Q;
const filled = (c: { k: string }) => c.k !== '.' && c.k !== 'f';

/** Okvir saća: veliki šestougao (ravan gore i dole) oko 6 ugaonih ćelija. */
const FRAME = [
  [R, 0],
  [0, R],
  [-R, R],
  [-R, 0],
  [0, -R],
  [R, -R],
]
  .map(([q, r]) => {
    const [x, y] = hexXY(q!, r!);
    return `${(CX + x * 1.3).toFixed(2)},${(CY + y * 1.3).toFixed(2)}`;
  })
  .join(' ');
const FRAME_BOTTOM = CY + 1.5 * S * R * 1.3;
/** kapi meda koje cure niz donji rub okvira */
const DRIPS: [number, number][] = [
  [52, 6],
  [61, 9],
  [80, 4.5],
];

export function HexaBoard({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const trayY = FRAME_BOTTOM + 12;
  const H = compact ? FRAME_BOTTOM + 12 : trayY + 28;
  // ladica: tri mjesta ispod saća, srednji komad je onaj koji leti
  const slot = (i: number) => 4 + i * 44;
  const ts = 4.6;
  const tray = (i: number, cells: [number, number][], k: string) => {
    const pts = cells.map(([q, r]) => hexXY(q, r, ts));
    const xs = pts.map(([x]) => x);
    const ys = pts.map(([, y]) => y);
    const ox = slot(i) + 20 - (Math.min(...xs) + Math.max(...xs)) / 2;
    const oy = trayY + 13 - (Math.min(...ys) + Math.max(...ys)) / 2;
    return pts.map(([x, y], j) => <HexCell key={`${i}-${j}`} cx={ox + x} cy={oy + y} k={k} s={ts} />);
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden>
      {/* okvir: topli sjaj, tamni vosak i zlatni rub, pa kapi meda dole */}
      <polygon points={FRAME} fill="#f2b63226" stroke="#f2b63226" strokeWidth={6} strokeLinejoin="round" />
      <polygon points={FRAME} fill="#1e1103" stroke="#f2b632" strokeWidth={1.4} strokeLinejoin="round" />
      {DRIPS.map(([x, len]) => (
        <path key={x} d={`M${x - 2.6} ${FRAME_BOTTOM - 1} L${x + 2.6} ${FRAME_BOTTOM - 1} L${x + 2.2} ${FRAME_BOTTOM + len} A2.2 2.2 0 0 1 ${x - 2.2} ${FRAME_BOTTOM + len} Z`} fill="#f2b632" />
      ))}
      {DRIPS.map(([x, len]) => (
        <circle key={`g${x}`} cx={x - 0.8} cy={FRAME_BOTTOM + len - 0.4} r={0.7} fill="#fff6cf" />
      ))}

      {CELLS.map((c) => {
        const [x, y] = at(c.q, c.r);
        return <WaxCell key={`w${c.q},${c.r}`} cx={x} cy={y} />;
      })}
      {CELLS.filter((c) => c.k === 'f').map((c) => {
        const [x, y] = at(c.q, c.r);
        return <Flower key={`f${c.q},${c.r}`} cx={x} cy={y} />;
      })}

      <g>
        {CELLS.filter((c) => filled(c) && !onLine(c)).map((c) => {
          const [x, y] = at(c.q, c.r);
          return <HexCell key={`${c.q},${c.r}`} cx={x} cy={y} k={c.k} />;
        })}
      </g>
      <g className="hx-clear">
        {CELLS.filter((c) => filled(c) && onLine(c)).map((c) => {
          const [x, y] = at(c.q, c.r);
          return <HexCell key={`${c.q},${c.r}`} cx={x} cy={y} k={c.k} />;
        })}
      </g>

      {/* sjena gdje komad pada i zlatni rub reda koji će nestati */}
      <g className="hx-ghost">
        {PIECE.map(([q, r]) => {
          const [x, y] = at(q, r);
          return <polygon key={`${q},${r}`} points={hexPoints(x, y, S * 0.8)} fill={COLORS[PIECE_K]} opacity={0.45} />;
        })}
        {CELLS.filter(onLine).map((c) => {
          const [x, y] = at(c.q, c.r);
          return <polygon key={`o${c.r}`} points={hexPoints(x, y, S * 0.93)} fill="none" stroke="#ffd24a" strokeWidth={1} strokeLinejoin="round" />;
        })}
      </g>

      <g className="hx-move">
        {PIECE.map(([q, r]) => {
          const [x, y] = at(q, r);
          return <HexCell key={`${q},${r}`} cx={x} cy={y} k={PIECE_K} />;
        })}
      </g>

      <g className="hx-flash" fill="#fff8dc">
        {CELLS.filter(onLine).map((c) => {
          const [x, y] = at(c.q, c.r);
          return <polygon key={`x${c.r}`} points={hexPoints(x, y, S * 0.9)} />;
        })}
      </g>
      <text className="hx-pop" x={CX} y={CY + 4} textAnchor="middle" fontSize={compact ? 17 : 14} fontWeight={900} fill="#ffd24a" stroke="#2a1806" strokeWidth={1} paintOrder="stroke">
        +17
      </text>

      <Bee x={125} y={19} scale={compact ? 1.2 : 1} />

      {!compact && (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={slot(i)} y={trayY} width={40} height={26} rx={6} fill="#2a180655" stroke="#f2b63240" strokeWidth={0.6} />
          ))}
          {tray(
            0,
            [
              [0, 0],
              [1, 0],
            ],
            '5',
          )}
          {tray(
            2,
            [
              [0, 0],
              [1, 0],
              [-1, 1],
              [0, 1],
            ],
            'h',
          )}
        </g>
      )}
    </svg>
  );
}
