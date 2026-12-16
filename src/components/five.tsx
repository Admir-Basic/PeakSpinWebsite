/**
 * Pet u nizu (SVG): staklena tamnoplava tabla 9 × 9 (u igri počinje 9 × 9 i raste do 19 × 19) sa zaobljenim
 * pločicama i sjajnim kamenčićima u bojama igrača (tirkizna, koralna, limun, ljubičasta). Zadnji koralni potez
 * pulsira, tirkizni kamenčić padne u rupu kose linije, zlatna nit se provuče preko pet kamenčića i iskoči +15,
 * pa se sve vrati (CSS `fv-*` u globals.css). Ispod table su dva mjesta, a tirkiznom ističe sat poteza.
 * `compact` = samo tabla (kartica na početnoj).
 */
const N = 9;
const C = 12;
const W = N * C + 12;

/** Boje kamenčića po mjestu: tirkizna, koralna, limun, ljubičasta. */
export const STONE_COLORS = ['#1fc7b4', '#ff6550', '#ffc531', '#9a68f2'] as const;

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))));
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Jedan sjajan kamenčić: sjena, tamniji rub, lice u boji i odsjaj. */
export function Stone({ cx, cy, r, k }: { cx: number; cy: number; r: number; k: number }) {
  const c = STONE_COLORS[k % STONE_COLORS.length]!;
  return (
    <g>
      <ellipse cx={cx} cy={cy + r * 0.22} rx={r} ry={r * 0.92} fill="#00000055" />
      <circle cx={cx} cy={cy} r={r} fill={shade(c, -0.38)} />
      <circle cx={cx} cy={cy - r * 0.09} r={r * 0.88} fill={c} />
      <circle cx={cx + r * 0.12} cy={cy + r * 0.12} r={r * 0.62} fill={shade(c, -0.12)} opacity={0.45} />
      <ellipse cx={cx - r * 0.3} cy={cy - r * 0.42} rx={r * 0.36} ry={r * 0.2} fill="#fff" opacity={0.6} transform={`rotate(-28 ${cx - r * 0.3} ${cy - r * 0.42})`} />
    </g>
  );
}

/** Zlatna zvijezda na pločici (kampanja: ko stavi kamenčić na nju, uzme je). */
function Star({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = ((36 * i - 90) * Math.PI) / 180;
    const d = i % 2 === 0 ? r : r * 0.45;
    return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
  return <polygon points={pts} fill="#ffcc33" stroke="#b07a10" strokeWidth={0.5} strokeLinejoin="round" />;
}

/** Centar polja (x, y) na tabli 9 × 9. */
const at = (x: number, y: number): [number, number] => [12 + x * C, 12 + y * C];

/** Pobjednički niz ukoso (/): od (2, 6) do (6, 2); (5, 3) je potez koji ga zatvori. */
const LINE: [number, number][] = [
  [2, 6],
  [3, 5],
  [4, 4],
  [5, 3],
  [6, 2],
];
const DROP: [number, number] = [5, 3];
/** kamenčići na tabli prije poteza: 0 = tirkizna (ti), 1 = koralna (bot); zadnji koralni je (6, 6) */
const STONES: [number, number, number][] = [
  [2, 6, 0],
  [3, 5, 0],
  [4, 4, 0],
  [6, 2, 0],
  [2, 4, 0],
  [1, 7, 1],
  [3, 3, 1],
  [5, 4, 1],
  [4, 5, 1],
  [6, 6, 1],
];
const LAST: [number, number] = [6, 6];
const STAR: [number, number] = [7, 1];

export function FiveBoard({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const H = compact ? W : W + 30;
  const id = compact ? 'fv-c' : 'fv-f';
  const r = C * 0.4;
  const [ax, ay] = at(...LINE[0]!);
  const [bx, by] = at(...LINE[LINE.length - 1]!);
  const e = 3;
  const [lx, ly] = at(...LAST);
  const [dx, dy] = at(...DROP);
  const barY = W + 6;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#24407a" />
          <stop offset="0.55" stopColor="#15264d" />
          <stop offset="1" stopColor="#0b1530" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* staklena tabla: tirkizni sjaj, tamnoplavo staklo, svijetli rub i odsjaj preko gornjeg ugla */}
      <rect x={1} y={1} width={W - 2} height={W - 2} rx={10} fill="#1fa59a22" stroke="#1fa59a22" strokeWidth={4} />
      <rect x={2} y={2} width={W - 4} height={W - 4} rx={9} fill={`url(#${id}-glass)`} stroke="#7fd8ff55" strokeWidth={0.9} />
      {Array.from({ length: N * N }, (_, i) => {
        const [x, y] = at(i % N, Math.floor(i / N));
        return <rect key={i} x={x - 5.2} y={y - 5.2} width={10.4} height={10.4} rx={2.6} fill="#ffffff0f" stroke="#ffffff1a" strokeWidth={0.4} />;
      })}
      <path d={`M2 11 Q2 2 11 2 L${W * 0.62} 2 L2 ${W * 0.62} Z`} fill={`url(#${id}-sheen)`} />

      {!compact && <Star cx={at(...STAR)[0]} cy={at(...STAR)[1]} r={4.2} />}

      {/* zadnji potez protivnika pulsira */}
      <rect className="fv-last" x={lx - 5.6} y={ly - 5.6} width={11.2} height={11.2} rx={3} fill="none" stroke="#ff6550" strokeWidth={1} />

      {STONES.map(([x, y, k]) => {
        const [cx, cy] = at(x, y);
        return <Stone key={`${x},${y}`} cx={cx} cy={cy} r={r} k={k} />;
      })}

      <g className="fv-drop">
        <Stone cx={dx} cy={dy} r={r} k={0} />
      </g>

      {/* pobjednički niz: sjaj oko kamenčića i zlatna nit preko njih */}
      <g className="fv-win">
        {LINE.map(([x, y]) => {
          const [cx, cy] = at(x, y);
          return <circle key={`${x},${y}`} cx={cx} cy={cy} r={r + 1.4} fill="none" stroke="#ffd24a" strokeWidth={0.9} opacity={0.8} />;
        })}
      </g>
      <g className="fv-thread">
        <path d={`M${ax - e} ${ay + e} L${bx + e} ${by - e}`} pathLength={1} stroke="#ffcc3355" strokeWidth={4.5} strokeLinecap="round" fill="none" />
        <path d={`M${ax - e} ${ay + e} L${bx + e} ${by - e}`} pathLength={1} stroke="#ffd24a" strokeWidth={1.8} strokeLinecap="round" fill="none" />
        <path d={`M${ax - e} ${ay + e} L${bx + e} ${by - e}`} pathLength={1} stroke="#fff6cf" strokeWidth={0.6} strokeLinecap="round" fill="none" />
      </g>
      <text className="fv-pop" x={W / 2 + 22} y={30} textAnchor="middle" fontSize={compact ? 17 : 14} fontWeight={900} fill="#ffd24a" stroke="#0b1530" strokeWidth={1} paintOrder="stroke">
        +15
      </text>

      {!compact && (
        <g>
          {/* dva mjesta za stolom: ti (tirkizna, sa satom poteza) i bot (koralna) */}
          {[0, 1].map((k) => {
            const x = W / 2 - 30 + k * 34;
            return (
              <g key={k} opacity={k === 0 ? 1 : 0.6}>
                <rect x={x} y={barY} width={26} height={20} rx={7} fill="#0b153099" stroke={k === 0 ? '#1fc7b455' : '#ffffff22'} strokeWidth={0.7} />
                <Stone cx={x + 13} cy={barY + 10} r={5} k={k} />
              </g>
            );
          })}
          <circle cx={W / 2 - 17} cy={barY + 10} r={7.6} fill="none" stroke="#ffffff22" strokeWidth={1.2} />
          <circle className="fv-clock" cx={W / 2 - 17} cy={barY + 10} r={7.6} pathLength={1} fill="none" stroke="#1fc7b4" strokeWidth={1.2} strokeLinecap="round" transform={`rotate(-90 ${W / 2 - 17} ${barY + 10})`} />
        </g>
      )}
    </svg>
  );
}
