'use client';

import { useCallback, useEffect, useReducer, useRef, useState, type ReactNode } from 'react';
import { BlocksBoard, Cell, COLORS } from './blocks';

/**
 * Mala igra padajućih blokova na stranici igre (kao rolne na stranici Pickupa): prije starta se vrti
 * animacija `BlocksBoard`, a "Probaj ovdje" pokrene pravu partiju na istoj tabli 9 × 18.
 * Samo za probu na webu: bez čuvanja, servera i rang liste (prava igra je u aplikaciji).
 * Dugmad ◀ ↻ ▼ ▶ i Baci (drže se i ponavljaju), tastatura: strelice i razmak.
 */
export interface BlocksPlayLabels {
  start: string;
  again: string;
  score: string;
  lines: string;
  over: string;
  keys: string;
  left: string;
  right: string;
  rotate: string;
  down: string;
  drop: string;
}

const S = 10;
const COLS = 9;
const ROWS = 18;
type Kind = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';
const KINDS: Kind[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

/** Oblici u kutiji n × n (okret = rotacija kutije). */
const SHAPES: Record<Kind, { n: number; cells: [number, number][] }> = {
  I: { n: 4, cells: [[0, 1], [1, 1], [2, 1], [3, 1]] },
  O: { n: 2, cells: [[0, 0], [1, 0], [0, 1], [1, 1]] },
  T: { n: 3, cells: [[1, 0], [0, 1], [1, 1], [2, 1]] },
  S: { n: 3, cells: [[1, 0], [2, 0], [0, 1], [1, 1]] },
  Z: { n: 3, cells: [[0, 0], [1, 0], [1, 1], [2, 1]] },
  J: { n: 3, cells: [[0, 0], [0, 1], [1, 1], [2, 1]] },
  L: { n: 3, cells: [[2, 0], [0, 1], [1, 1], [2, 1]] },
};

interface Piece {
  k: Kind;
  rot: number;
  x: number;
  y: number;
}
interface Game {
  board: (Kind | null)[][];
  piece: Piece;
  queue: Kind[];
  score: number;
  lines: number;
  over: boolean;
  /** redovi koji su upravo nestali (bljesak) */
  flash: number;
}

const POINTS = [0, 100, 300, 500, 800];

function cellsOf(p: Piece): [number, number][] {
  const { n, cells } = SHAPES[p.k];
  return cells.map(([cx, cy]) => {
    let x = cx;
    let y = cy;
    for (let i = 0; i < p.rot % 4; i++) [x, y] = [n - 1 - y, x];
    return [p.x + x, p.y + y];
  });
}

function fits(board: Game['board'], p: Piece): boolean {
  return cellsOf(p).every(([x, y]) => x >= 0 && x < COLS && y < ROWS && (y < 0 || !board[y]![x]));
}

/** Nova vreća od sedam komada (svaki jednom, izmiješano). */
function bag(): Kind[] {
  const b = [...KINDS];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j]!, b[i]!];
  }
  return b;
}

const spawn = (k: Kind): Piece => ({ k, rot: 0, x: Math.floor((COLS - SHAPES[k].n) / 2), y: k === 'I' ? -1 : 0 });

function newGame(): Game {
  const queue = [...bag(), ...bag()];
  return { board: Array.from({ length: ROWS }, () => Array<Kind | null>(COLS).fill(null)), piece: spawn(queue.shift()!), queue, score: 0, lines: 0, over: false, flash: 0 };
}

/** Komad legne: upiši ga, obriši pune redove, pa sljedeći komad (ne stane = kraj). */
function lock(g: Game, p: Piece, bonus = 0): Game {
  const board = g.board.map((r) => [...r]);
  let out = false;
  for (const [x, y] of cellsOf(p)) {
    if (y < 0) out = true;
    else board[y]![x] = p.k;
  }
  const kept = board.filter((r) => r.some((c) => !c));
  const cleared = ROWS - kept.length;
  while (kept.length < ROWS) kept.unshift(Array<Kind | null>(COLS).fill(null));
  const level = Math.floor(g.lines / 10);
  const queue = g.queue.length < 8 ? [...g.queue, ...bag()] : [...g.queue];
  const next = spawn(queue.shift()!);
  const over = out || !fits(kept, next);
  return { board: kept, piece: next, queue, score: g.score + POINTS[cleared]! * (level + 1) + bonus, lines: g.lines + cleared, over, flash: cleared ? g.flash + 1 : g.flash };
}

type Act = 'left' | 'right' | 'down' | 'rotate' | 'drop' | 'gravity' | 'new';

function reducer(g: Game, a: Act): Game {
  if (a === 'new') return newGame();
  if (g.over) return g;
  const p = g.piece;
  const tryMove = (q: Piece) => (fits(g.board, q) ? { ...g, piece: q } : g);
  switch (a) {
    case 'left':
      return tryMove({ ...p, x: p.x - 1 });
    case 'right':
      return tryMove({ ...p, x: p.x + 1 });
    case 'rotate': {
      // okret uz zid: probaj i pomaknut lijevo / desno / gore
      for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1]] as const) {
        const q = { ...p, rot: p.rot + 1, x: p.x + dx, y: p.y + dy };
        if (fits(g.board, q)) return { ...g, piece: q };
      }
      return g;
    }
    case 'down':
    case 'gravity': {
      const q = { ...p, y: p.y + 1 };
      if (fits(g.board, q)) return { ...g, piece: q, score: g.score + (a === 'down' ? 1 : 0) };
      return lock(g, p);
    }
    case 'drop': {
      let q = p;
      let d = 0;
      while (fits(g.board, { ...q, y: q.y + 1 })) {
        q = { ...q, y: q.y + 1 };
        d++;
      }
      return lock(g, q, d * 2);
    }
  }
}

function ghostOf(g: Game): Piece {
  let q = g.piece;
  while (fits(g.board, { ...q, y: q.y + 1 })) q = { ...q, y: q.y + 1 };
  return q;
}

/** Dugme koje se drži: prvi potez odmah, pa ponavljanje (kao u aplikaciji). */
function HoldButton({ onAct, repeat, label, wide, children }: { onAct: () => void; repeat: boolean; label: string; wide?: boolean; children: ReactNode }) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onPointerDown={(e) => {
        e.preventDefault();
        onAct();
        if (!repeat) return;
        const loop = (ms: number) => {
          timer.current = setTimeout(() => {
            onAct();
            loop(55);
          }, ms);
        };
        loop(170);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      className={`grid h-12 touch-manipulation place-items-center rounded-xl border border-white/15 bg-white/10 text-xl font-extrabold text-white shadow-md transition select-none active:scale-90 active:bg-white/25 ${wide ? 'px-4 text-base' : 'w-12'}`}
    >
      {children}
    </button>
  );
}

/** Mali komad u bočnoj traci. */
function Mini({ k, cx, cy }: { k: Kind; cx: number; cy: number }) {
  const s = 6;
  const c = SHAPES[k].cells;
  const minY = Math.min(...c.map(([, y]) => y));
  const w = (Math.max(...c.map(([x]) => x)) + 1) * s;
  const h = (Math.max(...c.map(([, y]) => y)) - minY + 1) * s;
  return (
    <g>
      {c.map(([x, y]) => (
        <Cell key={`${x},${y}`} x={cx - w / 2 + x * s} y={cy - h / 2 + (y - minY) * s} k={k} s={s} />
      ))}
    </g>
  );
}

export function BlocksPlay({ labels, play }: { labels: { hold: string; next: string }; play: BlocksPlayLabels }) {
  const [started, setStarted] = useState(false);
  const [g, dispatch] = useReducer(reducer, null, newGame);
  const act = useCallback((a: Act) => dispatch(a), []);
  const running = started && !g.over;

  // padanje: brže svakih 10 redova
  const speed = Math.max(110, 700 - Math.floor(g.lines / 10) * 90);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => dispatch('gravity'), speed);
    return () => clearInterval(id);
  }, [running, speed]);

  // tastatura (samo dok traje partija, da strelice inače skrolaju stranicu)
  useEffect(() => {
    if (!running) return;
    const keys: Record<string, Act> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'down', ArrowUp: 'rotate', ' ': 'drop', x: 'rotate', X: 'rotate' };
    const onKey = (e: KeyboardEvent) => {
      const a = keys[e.key];
      const el = e.target instanceof Element ? e.target : null;
      if (!a || el?.closest('input, textarea, select')) return;
      e.preventDefault();
      if (a === 'drop' && e.repeat) return;
      dispatch(a);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running]);

  const root = useRef<HTMLDivElement>(null);
  const start = () => {
    dispatch('new');
    setStarted(true);
    // tabla i dugmad cijeli u ekranu (na telefonu su ispod teksta)
    requestAnimationFrame(() => root.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  };

  const W = COLS * S;
  const H = ROWS * S;
  const ghost = ghostOf(g);
  const fmt = (n: number) => n.toLocaleString('de-DE');

  return (
    <div ref={root} className="grid scroll-mt-20 justify-items-center gap-4">
      {!started ? (
        <BlocksBoard labels={labels} className="mx-auto h-80 w-auto max-w-full sm:h-96" />
      ) : (
        <svg viewBox={`0 0 ${W + 44} ${H}`} className="mx-auto h-80 w-auto max-w-full touch-none select-none sm:h-96" role="img" aria-label={`${play.score} ${g.score}`}>
          <rect x={0} y={0} width={W} height={H} rx={3} fill="#0b1424" />
          <g stroke="#fff" strokeOpacity={0.05} strokeWidth={0.5}>
            {Array.from({ length: COLS - 1 }, (_, i) => (
              <line key={`v${i}`} x1={(i + 1) * S} y1={0} x2={(i + 1) * S} y2={H} />
            ))}
            {Array.from({ length: ROWS - 1 }, (_, i) => (
              <line key={`h${i}`} x1={0} y1={(i + 1) * S} x2={W} y2={(i + 1) * S} />
            ))}
          </g>
          {g.board.map((row, y) => row.map((k, x) => (k ? <Cell key={`${x},${y}`} x={x * S} y={y * S} k={k} /> : null)))}
          {!g.over && (
            <>
              <g fill="none" stroke={COLORS[g.piece.k]} strokeWidth={0.8} opacity={0.6}>
                {cellsOf(ghost)
                  .filter(([, y]) => y >= 0)
                  .map(([x, y]) => (
                    <rect key={`g${x},${y}`} x={x * S + 1} y={y * S + 1} width={S - 2} height={S - 2} rx={2} />
                  ))}
              </g>
              {cellsOf(g.piece)
                .filter(([, y]) => y >= 0)
                .map(([x, y]) => (
                  <Cell key={`p${x},${y}`} x={x * S} y={y * S} k={g.piece.k} />
                ))}
            </>
          )}
          {g.flash > 0 && <rect key={g.flash} className="bp-flash" x={0} y={0} width={W} height={H} rx={3} fill="#fff" />}

          <g fontSize={6} fontWeight={700} fill="#ffffff99" textAnchor="middle" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <text x={W + 24} y={8}>
              {labels.next}
            </text>
            <rect x={W + 7} y={11} width={34} height={58} rx={3} fill="#0b1424" />
            {g.queue.slice(0, 3).map((k, i) => (
              <Mini key={i} k={k} cx={W + 24} cy={22 + i * 18} />
            ))}
            <text x={W + 24} y={84}>
              {play.score}
            </text>
            <text x={W + 24} y={96} fontSize={9} fontWeight={900} fill="#ffcc33" style={{ textTransform: 'none', letterSpacing: 0 }}>
              {fmt(g.score)}
            </text>
            <text x={W + 24} y={114}>
              {play.lines}
            </text>
            <text x={W + 24} y={126} fontSize={9} fontWeight={900} fill="#fff" style={{ textTransform: 'none', letterSpacing: 0 }}>
              {g.lines}
            </text>
          </g>

          {g.over && (
            <g>
              <rect x={0} y={0} width={W} height={H} rx={3} fill="#0b1424" opacity={0.72} />
              <text x={W / 2} y={H / 2 - 6} textAnchor="middle" fontSize={11} fontWeight={900} fill="#fff">
                {play.over}
              </text>
              <text x={W / 2} y={H / 2 + 8} textAnchor="middle" fontSize={10} fontWeight={900} fill="#ffcc33">
                {fmt(g.score)}
              </text>
            </g>
          )}
        </svg>
      )}

      {running ? (
        <div className="grid justify-items-center gap-2">
          <div className="flex items-center gap-2">
            <HoldButton onAct={() => act('left')} repeat label={play.left}>
              ◀
            </HoldButton>
            <HoldButton onAct={() => act('down')} repeat label={play.down}>
              ▼
            </HoldButton>
            <HoldButton onAct={() => act('right')} repeat label={play.right}>
              ▶
            </HoldButton>
            <HoldButton onAct={() => act('rotate')} repeat={false} label={play.rotate}>
              ↻
            </HoldButton>
            <HoldButton onAct={() => act('drop')} repeat={false} label={play.drop} wide>
              {play.drop}
            </HoldButton>
          </div>
          <p className="hidden text-center text-xs text-white/60 sm:block">{play.keys}</p>
        </div>
      ) : (
        <button
          type="button"
          onClick={start}
          className="rounded-xl bg-gold px-5 py-2.5 font-extrabold text-[#1a1300] shadow-lg shadow-gold/20 transition hover:scale-105 active:scale-95"
        >
          ▶ {started ? play.again : play.start}
        </button>
      )}
    </div>
  );
}
