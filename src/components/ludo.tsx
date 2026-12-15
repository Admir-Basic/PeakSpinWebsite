/**
 * Tabla igre Ne ljuti se (SVG) kao u aplikaciji (`app/src/games/ludo/LudoArt.tsx`, `geometry.ts`): plus tabla
 * na mreži 11 × 11, bijela polja staze, kućice u boji do vrha u sredini, kolibe 2 × 2 u uglovima, start u boji.
 * Kocka se zavrti i pokaže 4, zelena figura skoči četiri polja i pojede ljubičastu, koja odleti u svoju kolibu
 * (CSS `ld-*` u globals.css). `compact` = bez zlatnog "?" polja (kartica na početnoj).
 */
type Cell = readonly [number, number];

const S = 10;
/** boje po indeksu kao u engineu: 0 zelena, 1 ljubičasta, 2 žuta, 3 plava (osnovna, svijetla, tamna) */
export const LUDO_COLORS: readonly (readonly [string, string, string])[] = [
  ['#2fbf71', '#7ff0b0', '#13814a'],
  ['#8b6cff', '#c6b6ff', '#5537c8'],
  ['#ffc531', '#ffe9a0', '#d08d00'],
  ['#3b9cff', '#a9d6ff', '#1563c4'],
];

/** staza od 40 polja u smjeru kazaljke, polje 0 = start zelene (kao `PATH` u aplikaciji) */
const PATH: readonly Cell[] = [
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0], [5, 0],
  [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [10, 5],
  [10, 6], [9, 6], [8, 6], [7, 6], [6, 6], [6, 7], [6, 8], [6, 9], [6, 10], [5, 10],
  [4, 10], [4, 9], [4, 8], [4, 7], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], [0, 5],
];
const STARTS = [0, 10, 20, 30];
/** kućice (od ulaza prema vrhu u sredini) */
const LANES: readonly (readonly Cell[])[] = [
  [[1, 5], [2, 5], [3, 5], [4, 5]],
  [[5, 1], [5, 2], [5, 3], [5, 4]],
  [[9, 5], [8, 5], [7, 5], [6, 5]],
  [[5, 9], [5, 8], [5, 7], [5, 6]],
];
/** kolibe u uglovima */
const BASES: readonly (readonly Cell[])[] = [
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[9, 0], [10, 0], [9, 1], [10, 1]],
  [[9, 9], [10, 9], [9, 10], [10, 10]],
  [[0, 9], [1, 9], [0, 10], [1, 10]],
];

const at = ([c, r]: Cell): [number, number] => [c * S + S / 2, r * S + S / 2];
const R = S * 0.4;

/** figure koje stoje (boja, polje); zelena sa [1, 4] i ljubičasta sa [4, 3] se miču posebno */
const STILL: [number, Cell][] = [
  [0, LANES[0]![1]!],
  [0, BASES[0]![2]!],
  [0, BASES[0]![3]!],
  [1, BASES[1]![0]!],
  [1, BASES[1]![1]!],
  [1, BASES[1]![2]!],
  [2, PATH[25]!],
  [2, LANES[2]![1]!],
  [2, BASES[2]![2]!],
  [2, BASES[2]![3]!],
  [3, PATH[32]!],
  [3, PATH[21]!],
  [3, BASES[3]![2]!],
  [3, BASES[3]![3]!],
];
const WALKER = PATH[1]!;
const VICTIM = PATH[5]!;
const MYSTERY = PATH[16]!;

/** Gradijenti figura i polja; `p` = prefiks id-jeva (tabla i ukrasi na istoj stranici). */
function Defs({ p }: { p: string }) {
  return (
    <defs>
      {LUDO_COLORS.map(([base, light, dark], k) => (
        <g key={k}>
          <linearGradient id={`${p}b${k}`} x1={0} x2={1} y1={0} y2={0}>
            <stop offset={0} stopColor={dark} />
            <stop offset={0.35} stopColor={base} />
            <stop offset={0.6} stopColor={light} />
            <stop offset={1} stopColor={dark} />
          </linearGradient>
          <radialGradient id={`${p}h${k}`} cx={0.33} cy={0.35} r={0.69}>
            <stop offset={0} stopColor={light} />
            <stop offset={0.5} stopColor={base} />
            <stop offset={1} stopColor={dark} />
          </radialGradient>
          <radialGradient id={`${p}l${k}`} cx={0.35} cy={0.33} r={0.8}>
            <stop offset={0} stopColor={light} />
            <stop offset={0.5} stopColor={base} />
            <stop offset={1} stopColor={dark} />
          </radialGradient>
        </g>
      ))}
      <radialGradient id={`${p}f`} cx={0.35} cy={0.33} r={0.8}>
        <stop offset={0} stopColor="#fffaf0" />
        <stop offset={1} stopColor="#e2d6bb" />
      </radialGradient>
      <linearGradient id={`${p}frame`} x1={0} x2={0} y1={0} y2={1}>
        <stop offset={0} stopColor="#3a4090" />
        <stop offset={1} stopColor="#1a1e4a" />
      </linearGradient>
      <radialGradient id={`${p}felt`} cx={0.5} cy={0.45} r={0.68}>
        <stop offset={0} stopColor="#3b4290" />
        <stop offset={1} stopColor="#1f2458" />
      </radialGradient>
      <radialGradient id={`${p}coin`} cx={0.36} cy={0.33} r={0.75}>
        <stop offset={0} stopColor="#fff6c4" />
        <stop offset={0.55} stopColor="#ffcf3a" />
        <stop offset={1} stopColor="#d08d00" />
      </radialGradient>
    </defs>
  );
}

/** Pijun oko (0, 0) kao `PawnShape` u aplikaciji: postolje na y ≈ 11, glava na y ≈ -11. */
function PawnShape({ c, p }: { c: number; p: string }) {
  const [base, , dark] = LUDO_COLORS[c]!;
  return (
    <g>
      <ellipse cx={0} cy={9.5} rx={10} ry={4} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={11} rx={10.5} ry={3.6} fill={dark} />
      <path d="M-10.5 10 Q-10.5 6 -6 5 Q-3.5 -1 -4.6 -4 L4.6 -4 Q3.5 -1 6 5 Q10.5 6 10.5 10 Q0 14 -10.5 10Z" fill={`url(#${p}b${c})`} />
      <ellipse cx={0} cy={-4.6} rx={6.4} ry={2.2} fill={base} stroke={dark} strokeWidth={0.8} />
      <circle cx={0} cy={-11} r={7.2} fill={`url(#${p}h${c})`} />
      <ellipse cx={-2.6} cy={-14} rx={2.4} ry={1.5} fill="#fff" opacity={0.75} />
      <circle cx={-2.4} cy={-10.4} r={1.25} fill="#0b1022" />
      <circle cx={2.4} cy={-10.4} r={1.25} fill="#0b1022" />
      <path d="M-1.8 -7.6 Q0 -6.2 1.8 -7.6" fill="none" stroke="#0b1022" strokeWidth={1} strokeLinecap="round" />
    </g>
  );
}

/** veličina pijuna u polju (kao u aplikaciji: 86 % polja) */
const PAWN_SCALE = (S / 27.3) * 0.86;

function Pawn({ cell, c, p }: { cell: Cell; c: number; p: string }) {
  const [x, y] = at(cell);
  return (
    <g transform={`translate(${x} ${y - 0.9}) scale(${PAWN_SCALE})`}>
      <PawnShape c={c} p={p} />
    </g>
  );
}

/** Polje staze: bijelo sa odsjajem, ili start u boji igrača sa bijelim trouglom. */
function Field({ cell, start, p }: { cell: Cell; start: number; p: string }) {
  const [x, y] = at(cell);
  const c = start >= 0 ? LUDO_COLORS[start]! : null;
  return (
    <g>
      <circle cx={x} cy={y + 0.5} r={R} fill="#00000066" />
      <circle cx={x} cy={y} r={R} fill={c ? c[2] : '#7d7357'} />
      <circle cx={x} cy={y} r={R - 0.45} fill={c ? `url(#${p}l${start})` : `url(#${p}f)`} />
      {c ? (
        <path d={`M${x - R * 0.42} ${y + R * 0.3} L${x} ${y - R * 0.38} L${x + R * 0.42} ${y + R * 0.3}Z`} fill="#fff" opacity={0.9} />
      ) : (
        <circle cx={x - R * 0.25} cy={y - R * 0.3} r={R * 0.32} fill="#fff" opacity={0.55} />
      )}
    </g>
  );
}

/** Vrh u sredini: planina sa snijegom, zeleni i ljubičasti brijeg, zlatni luk i zastavica (kao `Summit`). */
function Summit() {
  const [cx, cy] = at([5, 5]);
  return (
    <g transform={`translate(${cx} ${cy + 0.8}) scale(0.264)`}>
      <circle r={21} fill="#0b1022" opacity={0.25} />
      <path d="M-17 11 L-3 -15 L3 -6 L8 -12 L18 11Z" fill="#eef2ff" />
      <path d="M-3 -15 L-8 -6 L-4 -8 L-1 -5 L2 -8Z" fill="#fff" />
      <path d="M-17 11 L-9 -2 L-1 11Z" fill={LUDO_COLORS[0]![0]} />
      <path d="M18 11 L10 0 L2 11Z" fill={LUDO_COLORS[1]![0]} />
      <path d="M-14 1 Q0 -24 15 -1" fill="none" stroke="#ffcf3a" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M-3 -15 L-3 -25 L5 -22 L-3 -19" fill="#ff5a5a" />
    </g>
  );
}

/** tačkice kocke (−1, 0, 1 po osi) */
const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

function Face({ v, className, delay }: { v: number; className: string; delay?: number }) {
  return (
    <g className={className} style={delay === undefined ? undefined : { animationDelay: `${delay}s` }}>
      {PIPS[v]!.map(([dx, dy]) => (
        <circle key={`${dx},${dy}`} cx={dx * 3.6} cy={dy * 3.6} r={1.3} fill="#1b1b1b" />
      ))}
    </g>
  );
}

/** Kocka u praznom uglu table: zavrti se, usput trepnu druga lica, pa stane na 4. */
function Dice() {
  return (
    <g transform="translate(81 80) rotate(-10)">
      <g className="ld-roll">
        <rect x={-7} y={-5.8} width={14} height={14} rx={3.2} fill="#00000080" />
        <rect x={-7} y={-7} width={14} height={14} rx={3.2} fill="#fbf7ee" stroke="#d9cdb4" strokeWidth={0.5} />
        <rect x={-5.4} y={-6.2} width={10.8} height={2.4} rx={1.2} fill="#fff" opacity={0.8} />
        <Face v={4} className="ld-face" />
        {[6, 1, 3, 5].map((v, i) => (
          <Face key={v} v={v} className="ld-flick" delay={0.48 + i * 0.21} />
        ))}
      </g>
    </g>
  );
}

/** Zlatno "?" polje iz Zabave (kao `MysteryField`): novčić sa upitnikom i sjajem koji diše. */
function Mystery({ p }: { p: string }) {
  const [x, y] = at(MYSTERY);
  return (
    <g transform={`translate(${x} ${y}) scale(0.45)`}>
      <circle r={11.5} fill="#ffcf3a" className="ld-glow" />
      <circle r={9} fill={`url(#${p}coin)`} stroke="#a86e00" strokeWidth={1} />
      <circle r={6.4} fill="none" stroke="#a86e00" strokeWidth={0.8} opacity={0.6} />
      <path d="M-3.6 -3.6 Q-3.6 -7.6 0 -7.6 Q3.8 -7.6 3.8 -4.2 Q3.8 -1.8 1.2 -0.6 Q0 0 0 2.2" fill="none" stroke="#5a3600" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
      <circle cy={5} r={1.35} fill="#5a3600" />
    </g>
  );
}

export function LudoBoard({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const p = compact ? 'ldc' : 'ld';
  const band = (x: number, y: number, w: number, h: number) => <rect x={x * S + 0.7} y={y * S + 0.7} width={w * S - 1.4} height={h * S - 1.4} rx={5} fill="#0b1022" opacity={0.16} />;
  const [vx, vy] = at(VICTIM);
  return (
    <svg viewBox="-8 -8 126 126" className={className} aria-hidden>
      <Defs p={p} />
      <rect x={-7.9} y={-6.6} width={125.8} height={124.4} rx={11} fill="#00000088" />
      <rect x={-7.9} y={-7.9} width={125.8} height={125.3} rx={11} fill={`url(#${p}frame)`} />
      <rect x={-5.5} y={-5.5} width={121} height={120.3} rx={9.2} fill={`url(#${p}felt)`} stroke="#ffffff26" strokeWidth={0.75} />
      {band(4, 0, 3, 11)}
      {band(0, 4, 11, 3)}

      {BASES.map((cells, k) => {
        const [x0, y0] = at(cells[0]!);
        const c = LUDO_COLORS[k]![0];
        return (
          <g key={k}>
            <rect x={x0 - S * 0.62} y={y0 - S * 0.62} width={S * 2.24} height={S * 2.24} rx={S * 0.66} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={0.8} />
            {cells.map((cell, i) => {
              const [x, y] = at(cell);
              return <circle key={i} cx={x} cy={y} r={R} fill="#0b102247" stroke={c} strokeWidth={0.6} strokeOpacity={0.9} />;
            })}
          </g>
        );
      })}

      {LANES.map((cells, k) =>
        cells.map((cell, i) => {
          const [x, y] = at(cell);
          return (
            <g key={`${k}-${i}`}>
              <circle cx={x} cy={y + 0.5} r={R} fill="#00000066" />
              <circle cx={x} cy={y} r={R} fill={LUDO_COLORS[k]![2]} />
              <circle cx={x} cy={y} r={R - 0.5} fill={`url(#${p}l${k})`} />
              <circle cx={x} cy={y} r={R * 0.45} fill="#fff" opacity={0.35} />
            </g>
          );
        }),
      )}

      {PATH.map((cell, i) => (
        <Field key={i} cell={cell} start={STARTS.indexOf(i)} p={p} />
      ))}
      <Summit />
      {!compact && <Mystery p={p} />}

      {STILL.map(([c, cell], i) => (
        <Pawn key={i} cell={cell} c={c} p={p} />
      ))}

      {/* pogođena figura: crveni prsten kad zelena stane na nju */}
      <circle className="ld-burst" cx={vx} cy={vy} r={R + 1.2} fill="none" stroke="#ff4d4d" strokeWidth={0.9} />
      <g className="ld-walk">
        <Pawn cell={WALKER} c={0} p={p} />
      </g>
      <g className="ld-fly">
        <Pawn cell={VICTIM} c={1} p={p} />
      </g>

      <Dice />
    </svg>
  );
}

/** Jedan pijun (ukras u pozadini stranice), visina = `size` rem. */
export function PawnIcon({ color, size }: { color: number; size: number }) {
  const p = `ldi${color}`;
  return (
    <svg viewBox="-12 -20 24 35" style={{ width: `${size * 0.69}rem`, height: `${size}rem` }}>
      <Defs p={p} />
      <PawnShape c={color} p={p} />
    </svg>
  );
}
