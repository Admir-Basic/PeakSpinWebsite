/**
 * Iks-oks (SVG): školska ploča sa drvenim okvirom, mrežom kredom i znakovima kao neon kreda (✕ narandžasta, ◯ tirkizna,
 * iste boje kao u aplikaciji). Zadnji ✕ se iscrta, žuta kreda prevuče pobjednički niz ukoso i iskoči +10, pa se sve vrati
 * (CSS `tt-*` u globals.css; bez animacije je slika gotove partije). Ispod ploče je polica sa kredom i spužvom.
 * `compact` = samo ploča (kartica na početnoj).
 */
export const TT_COLORS = ['#ff9d3b', '#3fe0cf'] as const;

const S = 30;
const PAD = 12;
const W = S * 3 + PAD * 2;

/** Centar polja 0–8 na ploči. */
const at = (c: number): [number, number] => [PAD + (c % 3) * S + S / 2, PAD + Math.floor(c / 3) * S + S / 2];

/** ✕ kredom: dvije malo krive crte (`pathLength` 1 za iscrtavanje). */
export function ChalkX({ cx, cy, r, className }: { cx: number; cy: number; r: number; className?: string }) {
  const d = `M${cx - r} ${cy - r} Q${cx - r * 0.1} ${cy + r * 0.06} ${cx + r} ${cy + r} M${cx + r} ${cy - r} Q${cx + r * 0.08} ${cy - r * 0.04} ${cx - r} ${cy + r}`;
  return (
    <g className={className}>
      <path d={d} pathLength={1} stroke={TT_COLORS[0]} strokeOpacity={0.35} strokeWidth={r * 0.7} strokeLinecap="round" fill="none" />
      <path d={d} pathLength={1} stroke={TT_COLORS[0]} strokeWidth={r * 0.32} strokeLinecap="round" fill="none" />
      <path d={d} pathLength={1} stroke="#ffe0b8" strokeWidth={r * 0.1} strokeLinecap="round" fill="none" />
    </g>
  );
}

/** ◯ kredom: krug koji se na kraju malo preklopi (kao rukom). */
export function ChalkO({ cx, cy, r, className }: { cx: number; cy: number; r: number; className?: string }) {
  const d = `M${cx + r * 0.2} ${cy - r} C${cx + r * 1.25} ${cy - r * 0.95} ${cx + r * 1.15} ${cy + r * 1.05} ${cx} ${cy + r} C${cx - r * 1.2} ${cy + r * 0.95} ${cx - r * 1.1} ${cy - r * 1.05} ${cx + r * 0.35} ${cy - r * 0.92}`;
  return (
    <g className={className}>
      <path d={d} pathLength={1} stroke={TT_COLORS[1]} strokeOpacity={0.35} strokeWidth={r * 0.7} strokeLinecap="round" fill="none" />
      <path d={d} pathLength={1} stroke={TT_COLORS[1]} strokeWidth={r * 0.32} strokeLinecap="round" fill="none" />
      <path d={d} pathLength={1} stroke="#cafff8" strokeWidth={r * 0.1} strokeLinecap="round" fill="none" />
    </g>
  );
}

/** Babuška (Babuške): tijelo u boji igrača, lice, marama i cvijet. `k` 0 = narandžasta, 1 = tirkizna. */
export function Doll({ cx, cy, h, k }: { cx: number; cy: number; h: number; k: number }) {
  const c = k === 0 ? ['#ff9d3b', '#b5520c', '#ffe0b8'] : ['#3fe0cf', '#0a8073', '#cafff8'];
  const w = h * 0.72;
  const top = cy - h / 2;
  return (
    <g>
      <ellipse cx={cx} cy={cy + h / 2} rx={w * 0.5} ry={h * 0.06} fill="#00000040" />
      <path d={`M${cx} ${top} C${cx + w * 0.42} ${top} ${cx + w * 0.36} ${cy - h * 0.12} ${cx + w * 0.3} ${cy - h * 0.06} C${cx + w * 0.62} ${cy + h * 0.06} ${cx + w * 0.56} ${cy + h * 0.5} ${cx} ${cy + h * 0.5} C${cx - w * 0.56} ${cy + h * 0.5} ${cx - w * 0.62} ${cy + h * 0.06} ${cx - w * 0.3} ${cy - h * 0.06} C${cx - w * 0.36} ${cy - h * 0.12} ${cx - w * 0.42} ${top} ${cx} ${top} Z`} fill={c[0]} stroke={c[1]} strokeWidth={h * 0.03} />
      <ellipse cx={cx} cy={cy - h * 0.2} rx={w * 0.24} ry={h * 0.15} fill="#ffe8d6" />
      <circle cx={cx - w * 0.08} cy={cy - h * 0.21} r={h * 0.02} fill="#2b2118" />
      <circle cx={cx + w * 0.08} cy={cy - h * 0.21} r={h * 0.02} fill="#2b2118" />
      <circle cx={cx - w * 0.15} cy={cy - h * 0.15} r={h * 0.03} fill="#f3a7a0" opacity={0.7} />
      <circle cx={cx + w * 0.15} cy={cy - h * 0.15} r={h * 0.03} fill="#f3a7a0" opacity={0.7} />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={cx + Math.cos((a * Math.PI) / 180) * h * 0.07} cy={cy + h * 0.2 + Math.sin((a * Math.PI) / 180) * h * 0.07} r={h * 0.055} fill="#fff" />
      ))}
      <circle cx={cx} cy={cy + h * 0.2} r={h * 0.04} fill="#ffd24a" />
      <ellipse cx={cx - w * 0.22} cy={cy + h * 0.02} rx={w * 0.08} ry={h * 0.12} fill={c[2]} opacity={0.35} />
    </g>
  );
}

/** Partija na ploči: ✕ 0, 4, ◯ 2, 3, 7; zadnji ✕ na 8 dovrši niz 0-4-8. */
const XS = [0, 4];
const OS = [2, 3, 7];
const LAST = 8;

export function TictacBoard({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const H = compact ? W : W + 18;
  const id = compact ? 'tt-c' : 'tt-f';
  const r = S * 0.3;
  const [ax, ay] = at(0);
  const [bx, by] = at(8);
  const e = 6;
  // mreža kredom: malo krive linije
  const grid = [
    `M${PAD + S} ${PAD + 3} Q${PAD + S + 1.2} ${PAD + S * 1.5} ${PAD + S - 0.6} ${PAD + S * 3 - 3}`,
    `M${PAD + S * 2} ${PAD + 4} Q${PAD + S * 2 - 1} ${PAD + S * 1.5} ${PAD + S * 2 + 0.8} ${PAD + S * 3 - 2}`,
    `M${PAD + 3} ${PAD + S} Q${PAD + S * 1.5} ${PAD + S - 1.2} ${PAD + S * 3 - 2} ${PAD + S + 0.6}`,
    `M${PAD + 2} ${PAD + S * 2 + 0.5} Q${PAD + S * 1.5} ${PAD + S * 2 + 1.2} ${PAD + S * 3 - 3} ${PAD + S * 2 - 0.4}`,
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b87a3d" />
          <stop offset="0.5" stopColor="#8a5226" />
          <stop offset="1" stopColor="#5e3416" />
        </linearGradient>
        <radialGradient id={`${id}-slate`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#2f6048" />
          <stop offset="0.6" stopColor="#1f4433" />
          <stop offset="1" stopColor="#142d22" />
        </radialGradient>
      </defs>

      {/* drveni okvir i zelena ploča sa tragovima brisanja */}
      <rect x={1} y={1} width={W - 2} height={W - 2} rx={9} fill={`url(#${id}-wood)`} />
      <rect x={6} y={6} width={W - 12} height={W - 12} rx={5} fill={`url(#${id}-slate)`} />
      <ellipse cx={W * 0.3} cy={W * 0.72} rx={W * 0.22} ry={W * 0.07} fill="#ffffff" opacity={0.05} transform={`rotate(-12 ${W * 0.3} ${W * 0.72})`} />
      <ellipse cx={W * 0.72} cy={W * 0.26} rx={W * 0.18} ry={W * 0.05} fill="#ffffff" opacity={0.04} transform={`rotate(8 ${W * 0.72} ${W * 0.26})`} />

      {grid.map((d) => (
        <path key={d} d={d} stroke="#f4f1e6" strokeOpacity={0.9} strokeWidth={1.6} strokeLinecap="round" fill="none" />
      ))}

      {XS.map((c) => {
        const [x, y] = at(c);
        return <ChalkX key={`x${c}`} cx={x} cy={y} r={r} />;
      })}
      {OS.map((c) => {
        const [x, y] = at(c);
        return <ChalkO key={`o${c}`} cx={x} cy={y} r={r} />;
      })}
      <ChalkX cx={at(LAST)[0]} cy={at(LAST)[1]} r={r} className="tt-draw" />

      {/* pobjednički niz: žuta kreda ukoso */}
      <g className="tt-line">
        <path d={`M${ax - e} ${ay - e} L${bx + e} ${by + e}`} pathLength={1} stroke="#ffe46b" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" fill="none" />
        <path d={`M${ax - e} ${ay - e} L${bx + e} ${by + e}`} pathLength={1} stroke="#fff3a8" strokeWidth={2.2} strokeLinecap="round" fill="none" />
      </g>
      <text className="tt-pop" x={W * 0.72} y={30} textAnchor="middle" fontSize={compact ? 15 : 12} fontWeight={900} fill="#ffe46b" stroke="#142d22" strokeWidth={1} paintOrder="stroke">
        +10
      </text>

      {!compact && (
        <g>
          {/* polica: letvica, dva komada krede i spužva */}
          <rect x={10} y={W + 2} width={W - 20} height={7} rx={2.5} fill="#7a4a22" />
          <rect x={10} y={W + 7} width={W - 20} height={2.5} rx={1} fill="#4f2e13" />
          <rect x={18} y={W - 1.5} width={16} height={4} rx={2} fill="#f7f4ea" />
          <rect x={37} y={W - 1} width={9} height={3.6} rx={1.8} fill="#ffe9a8" transform={`rotate(-8 41 ${W})`} />
          <g className="tt-sponge">
            <rect x={W - 36} y={W - 4} width={20} height={7.5} rx={1.8} fill="#f0b52a" />
            <rect x={W - 36} y={W + 0.5} width={20} height={3} rx={1} fill="#3f8a4a" />
            <circle cx={W - 30} cy={W - 1.8} r={0.9} fill="#c98a18" />
            <circle cx={W - 23} cy={W - 1.2} r={0.8} fill="#c98a18" />
          </g>
        </g>
      )}
    </svg>
  );
}

/** Mala slika načina: Klasik (3 × 3), Babuške (tri lutke), Tabla u tabli (devet malih tabli). */
export function TictacModeArt({ mode, className = '' }: { mode: 'classic' | 'nesting' | 'ultimate'; className?: string }) {
  const V = 60;
  return (
    <svg viewBox={`0 0 ${V} ${V}`} className={className} aria-hidden>
      <rect x={1} y={1} width={V - 2} height={V - 2} rx={7} fill="#8a5226" />
      <rect x={4} y={4} width={V - 8} height={V - 8} rx={4} fill="#1f4433" />
      {mode === 'classic' && (
        <g>
          {[24, 36].map((p) => (
            <g key={p}>
              <path d={`M${p} 10 L${p} 50`} stroke="#f4f1e6" strokeWidth={1.2} strokeLinecap="round" />
              <path d={`M10 ${p} L50 ${p}`} stroke="#f4f1e6" strokeWidth={1.2} strokeLinecap="round" />
            </g>
          ))}
          <ChalkX cx={17} cy={17} r={4} />
          <ChalkX cx={30} cy={30} r={4} />
          <ChalkO cx={43} cy={17} r={4} />
          <ChalkX cx={43} cy={43} r={4} />
        </g>
      )}
      {mode === 'nesting' && (
        <g>
          <Doll cx={15} cy={38} h={14} k={1} />
          <Doll cx={29} cy={33} h={22} k={0} />
          <Doll cx={45} cy={29} h={30} k={1} />
        </g>
      )}
      {mode === 'ultimate' && (
        <g>
          {Array.from({ length: 9 }, (_, b) => {
            const x0 = 8 + (b % 3) * 15;
            const y0 = 8 + Math.floor(b / 3) * 15;
            const won = b === 0 || b === 4 ? 0 : b === 2 ? 1 : -1;
            return (
              <g key={b}>
                <rect x={x0} y={y0} width={13} height={13} rx={2} fill={b === 8 ? '#ffe46b22' : 'none'} stroke={b === 8 ? '#ffe46b' : '#f4f1e655'} strokeWidth={0.6} />
                {won === 0 && <ChalkX cx={x0 + 6.5} cy={y0 + 6.5} r={4} />}
                {won === 1 && <ChalkO cx={x0 + 6.5} cy={y0 + 6.5} r={4} />}
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
