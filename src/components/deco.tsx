import type { CSSProperties, ReactNode } from 'react';
import { Cell as BfCell } from './blockfit';
import { Cell as BlCell } from './blocks';
import { PlayingCard } from './cards';
import { Die } from './dice';
import { Stone } from './five';
import { ChalkO, ChalkX, Doll } from './tictac';
import { HexCell, hexXY } from './hexa';
import { PawnIcon } from './ludo';
import { MahjongTile } from './mahjong';

/** Igra čija stranica je otvorena; ukrasi u pozadini su iz te igre (bez igre: mješavina). */
export type DecoGame = 'peaks' | 'mahjong' | 'freecell' | 'spider' | 'kockice' | 'spinyamb' | 'blocks' | 'blockfit' | 'hexa' | 'ludo' | 'five' | 'tictac';

type Item =
  | { kind: 'card'; rank: number; suit: number }
  | { kind: 'symbol'; s: string }
  | { kind: 'tile'; face: number }
  | { kind: 'die'; value: number }
  | { kind: 'pawn'; color: number }
  | { kind: 'blocks'; k: string; cells: [number, number][] }
  | { kind: 'blockfit'; k: string; cells: [number, number][] }
  | { kind: 'hexa'; k: string; cells: [number, number][] }
  | { kind: 'stone'; color: number; n: number }
  | { kind: 'chalk'; mark: 'x' | 'o' | 'doll'; k?: number };

/** Mjesta, veličine i kretanje su ista za sve igre; mijenja se samo šta lebdi. */
const SPOTS = [
  { left: '4%', top: '12%', size: 3.2, r: -14, t: 8, delay: 0, opacity: 0.25 },
  { left: '44%', top: '6%', size: 2.6, r: 12, t: 9, delay: 1.2, opacity: 0.2 },
  { left: '88%', top: '8%', size: 2.4, r: 0, t: 7, delay: 0.6, opacity: 0.3 },
  { left: '92%', top: '62%', size: 2.8, r: 18, t: 10, delay: 2, opacity: 0.2 },
  { left: '36%', top: '78%', size: 2.2, r: 0, t: 8, delay: 0.3, opacity: 0.25 },
  { left: '1%', top: '70%', size: 2.4, r: -8, t: 9, delay: 1.6, opacity: 0.18 },
  { left: '62%', top: '88%', size: 2, r: 0, t: 6.5, delay: 2.4, opacity: 0.22 },
];

const card = (rank: number, suit: number): Item => ({ kind: 'card', rank, suit });
const sym = (s: string): Item => ({ kind: 'symbol', s });
const T: [number, number][] = [[1, 0], [0, 1], [1, 1], [2, 1]];
const L: [number, number][] = [[2, 0], [0, 1], [1, 1], [2, 1]];
const O: [number, number][] = [[0, 0], [1, 0], [0, 1], [1, 1]];
const I: [number, number][] = [[0, 0], [1, 0], [2, 0], [3, 0]];
const S: [number, number][] = [[1, 0], [2, 0], [0, 1], [1, 1]];
const CORNER: [number, number][] = [[0, 0], [1, 0], [1, 1]];
const LINE3: [number, number][] = [[0, 0], [1, 0], [2, 0]];
const SQ: [number, number][] = [[0, 0], [1, 0], [0, 1], [1, 1]];
const ONE: [number, number][] = [[0, 0]];

const SETS: Record<DecoGame | 'mix', Item[]> = {
  mix: [card(1, 0), card(13, 1), sym('s5'), card(7, 2), sym('s3'), card(12, 3), sym('s1')],
  peaks: [card(1, 0), card(13, 1), card(5, 2), card(7, 3), card(12, 1), card(9, 0), card(3, 2)],
  freecell: [card(13, 0), card(1, 1), card(10, 3), card(11, 2), card(2, 0), card(12, 1), card(6, 3)],
  spider: [card(1, 0), card(13, 0), card(8, 0), card(12, 0), card(5, 0), card(11, 0), card(2, 0)],
  mahjong: [5, 28, 13, 32, 22, 31, 0].map((face): Item => ({ kind: 'tile', face })),
  kockice: [1, 5, 3, 6, 2, 4, 5].map((value): Item => ({ kind: 'die', value })),
  spinyamb: [sym('s1'), sym('s2'), sym('wild'), sym('s4'), sym('s3'), sym('s5'), sym('s6')],
  blocks: [
    { kind: 'blocks', k: 'T', cells: T },
    { kind: 'blocks', k: 'I', cells: I },
    { kind: 'blocks', k: 'O', cells: O },
    { kind: 'blocks', k: 'L', cells: L },
    { kind: 'blocks', k: 'S', cells: S },
    { kind: 'blocks', k: 'Z', cells: [[0, 0], [1, 0], [1, 1], [2, 1]] },
    { kind: 'blocks', k: 'J', cells: [[0, 0], [0, 1], [1, 1], [2, 1]] },
  ],
  blockfit: [
    { kind: 'blockfit', k: '1', cells: CORNER },
    { kind: 'blockfit', k: '4', cells: LINE3 },
    { kind: 'blockfit', k: '6', cells: SQ },
    { kind: 'blockfit', k: '3', cells: T },
    { kind: 'blockfit', k: '2', cells: ONE },
    { kind: 'blockfit', k: '5', cells: L },
    { kind: 'blockfit', k: '7', cells: CORNER },
  ],
  // Saće: mali komadi od šestouglova u bojama meda (aksijalne koordinate q, r)
  hexa: [
    { kind: 'hexa', k: 'h', cells: [[0, 0]] },
    { kind: 'hexa', k: '6', cells: [[0, 0], [1, 0], [0, 1]] },
    { kind: 'hexa', k: '2', cells: [[0, 0], [1, 0]] },
    { kind: 'hexa', k: 'h', cells: [[0, 0], [1, 0], [-1, 1], [0, 1]] },
    { kind: 'hexa', k: '6', cells: [[0, 0]] },
    { kind: 'hexa', k: '2', cells: [[0, 0], [0, 1], [0, 2]] },
    { kind: 'hexa', k: 'h', cells: [[0, 0], [1, -1], [1, 0]] },
  ],
  // Ne ljuti se: figure u četiri boje i kocke
  ludo: [
    { kind: 'pawn', color: 0 },
    { kind: 'die', value: 6 },
    { kind: 'pawn', color: 1 },
    { kind: 'pawn', color: 2 },
    { kind: 'die', value: 4 },
    { kind: 'pawn', color: 3 },
    { kind: 'pawn', color: 0 },
  ],
  // Pet u nizu: sjajni kamenčići u četiri boje i kratak kosi niz sa zlatnom niti
  five: [
    { kind: 'stone', color: 0, n: 1 },
    { kind: 'stone', color: 1, n: 1 },
    { kind: 'stone', color: 0, n: 3 },
    { kind: 'stone', color: 2, n: 1 },
    { kind: 'stone', color: 3, n: 1 },
    { kind: 'stone', color: 1, n: 3 },
    { kind: 'stone', color: 0, n: 1 },
  ],
  // Iks-oks: znakovi kredom i babuške
  tictac: [
    { kind: 'chalk', mark: 'x' },
    { kind: 'chalk', mark: 'o' },
    { kind: 'chalk', mark: 'doll', k: 0 },
    { kind: 'chalk', mark: 'x' },
    { kind: 'chalk', mark: 'doll', k: 1 },
    { kind: 'chalk', mark: 'o' },
    { kind: 'chalk', mark: 'x' },
  ],
};

/** Komad od šestouglova (SVG, šiljak gore), veličina ćelije kao kod komada od kocki. */
function HexPiece({ it, size }: { it: Extract<Item, { kind: 'hexa' }>; size: number }) {
  const pts = it.cells.map(([q, r]) => hexXY(q, r));
  const hw = 5 * Math.sqrt(3) + 1;
  const x0 = Math.min(...pts.map(([x]) => x)) - hw;
  const y0 = Math.min(...pts.map(([, y]) => y)) - 11;
  const w = Math.max(...pts.map(([x]) => x)) + hw - x0;
  const h = Math.max(...pts.map(([, y]) => y)) + 11 - y0;
  const cell = size * 0.42;
  return (
    <svg viewBox={`${x0} ${y0} ${w} ${h}`} style={{ width: `${(w / 10) * cell}rem`, height: `${(h / 10) * cell}rem` }}>
      {pts.map(([x, y], i) => (
        <HexCell key={i} cx={x} cy={y} k={it.k} />
      ))}
    </svg>
  );
}

/** Kamenčić iz Pet u nizu (SVG); `n` > 1 = kratak kosi niz istih kamenčića sa zlatnom niti. */
function StoneRow({ it, size }: { it: Extract<Item, { kind: 'stone' }>; size: number }) {
  const step = 10;
  const box = 12 + (it.n - 1) * step;
  const p = (i: number) => 6 + i * step;
  const w = size * (it.n > 1 ? 0.5 * (box / 12) : 0.85);
  return (
    <svg viewBox={`0 0 ${box} ${box}`} style={{ width: `${w}rem`, height: `${w}rem` }}>
      {Array.from({ length: it.n }, (_, i) => (
        <Stone key={i} cx={p(i)} cy={p(it.n - 1 - i)} r={4.8} k={it.color} />
      ))}
      {it.n > 1 && <path d={`M${p(0)} ${p(it.n - 1)} L${p(it.n - 1)} ${p(0)}`} stroke="#ffd24a" strokeWidth={1.2} strokeLinecap="round" />}
    </svg>
  );
}

/** Iks-oks: ✕ / ◯ kredom ili babuška (SVG). */
function ChalkItem({ it, size }: { it: Extract<Item, { kind: 'chalk' }>; size: number }) {
  const w = size * 0.9;
  return (
    <svg viewBox="0 0 20 20" style={{ width: `${w}rem`, height: `${w}rem` }}>
      {it.mark === 'x' && <ChalkX cx={10} cy={10} r={7} />}
      {it.mark === 'o' && <ChalkO cx={10} cy={10} r={7} />}
      {it.mark === 'doll' && <Doll cx={10} cy={10} h={18} k={it.k ?? 0} />}
    </svg>
  );
}

/** Komad od kocki (SVG), visina reda = `size` rem. */
function Piece({ it, size }: { it: Extract<Item, { kind: 'blocks' | 'blockfit' }>; size: number }) {
  const w = Math.max(...it.cells.map(([x]) => x)) + 1;
  const h = Math.max(...it.cells.map(([, y]) => y)) + 1;
  const Cell = it.kind === 'blocks' ? BlCell : BfCell;
  const cell = size * 0.42;
  return (
    <svg viewBox={`0 0 ${w * 10} ${h * 10}`} style={{ width: `${w * cell}rem`, height: `${h * cell}rem` }}>
      {it.cells.map(([x, y]) => (
        <Cell key={`${x},${y}`} x={x * 10} y={y * 10} k={it.k} />
      ))}
    </svg>
  );
}

function render(it: Item, size: number): ReactNode {
  switch (it.kind) {
    case 'card':
      return <PlayingCard card={{ rank: it.rank, suit: it.suit }} style={{ width: `${size}rem`, height: `${size / 0.67}rem`, fontSize: `${size * 0.42}rem` }} className="relative" />;
    case 'symbol':
      // eslint-disable-next-line @next/next/no-img-element -- ukras, statični SVG
      return <img src={`/symbols/${it.s}.svg`} alt="" style={{ width: `${size * 1.2}rem`, height: `${size * 1.2}rem` }} />;
    case 'tile':
      return <MahjongTile face={it.face} style={{ fontSize: `${size * 0.95}rem` }} />;
    case 'die':
      return <Die value={it.value} size={`${size * 0.9}rem`} />;
    case 'pawn':
      return <PawnIcon color={it.color} size={size * 1.1} />;
    case 'hexa':
      return <HexPiece it={it} size={size} />;
    case 'stone':
      return <StoneRow it={it} size={size} />;
    case 'chalk':
      return <ChalkItem it={it} size={size} />;
    default:
      return <Piece it={it} size={size} />;
  }
}

/** Ukrasi koji polako lebde iza naslova, po igri stranice (samo ukras, bez teksta za čitače ekrana). */
export function FloatingDeco({ game }: { game?: DecoGame }) {
  const items = SETS[game ?? 'mix'];
  return (
    <div className="deco pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {SPOTS.map((sp, i) => {
        const it = items[i % items.length]!;
        const style = { left: sp.left, top: sp.top, '--o': sp.opacity, '--r': `${sp.r}deg`, '--t': `${sp.t}s`, '--delay': `${sp.delay}s` } as CSSProperties;
        // vanjski: polako se nagne pri učitavanju; unutrašnji: lebdi
        return (
          <div key={i} className="tilt-in absolute" style={style}>
            <div className="float">{render(it, sp.size)}</div>
          </div>
        );
      })}
    </div>
  );
}
