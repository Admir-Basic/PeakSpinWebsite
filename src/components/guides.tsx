/**
 * Vodiči kampanja (isti likovi kao u aplikaciji, `app/src/components/GuideArt.tsx`), kao SVG u kutiji 100 × 100.
 * Oči trepću (CSS `blink`), lik lebdi (`bob`).
 */
const INK = '#2b2118';

function Face({ x, y, gap = 13, eye = 6, mouthY = 14, cheeks }: { x: number; y: number; gap?: number; eye?: number; mouthY?: number; cheeks?: string }) {
  const l = x - gap / 2 - 2;
  const r = x + gap / 2 + 2;
  return (
    <g>
      {cheeks && (
        <>
          <circle cx={x - gap - 3} cy={y + 9} r={4.5} fill={cheeks} opacity={0.55} />
          <circle cx={x + gap + 3} cy={y + 9} r={4.5} fill={cheeks} opacity={0.55} />
        </>
      )}
      <g className="guide-blink" style={{ transformOrigin: `${x}px ${y}px` }}>
        <circle cx={l} cy={y} r={eye} fill="#fff" />
        <circle cx={r} cy={y} r={eye} fill="#fff" />
        <circle cx={l + 0.8} cy={y + 0.8} r={eye * 0.55} fill={INK} />
        <circle cx={r + 0.8} cy={y + 0.8} r={eye * 0.55} fill={INK} />
        <circle cx={l + 1.6} cy={y - 0.8} r={eye * 0.18} fill="#fff" />
        <circle cx={r + 1.6} cy={y - 0.8} r={eye * 0.18} fill="#fff" />
      </g>
      <path d={`M${x - 5} ${y + mouthY - 1} Q${x} ${y + mouthY + 4} ${x + 5} ${y + mouthY - 1}`} stroke="#7a2e2e" strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  );
}

const ART: Record<string, React.ReactNode> = {
  kazaljka: (
    <g>
      <circle cx={50} cy={9} r={6} stroke="#c8961e" strokeWidth={4} fill="none" />
      <circle cx={50} cy={52} r={41} fill="#c8961e" />
      <circle cx={50} cy={52} r={36} fill="#e8b93a" />
      <circle cx={50} cy={52} r={31} fill="#f7eed5" />
      <g opacity={0.35} transform="rotate(20 50 50)">
        <path d="M50 18 L57 50 L43 50 Z" fill="#d23b3b" />
        <path d="M50 82 L57 50 L43 50 Z" fill="#8a8f99" />
      </g>
      <Face x={50} y={47} cheeks="#f08a7a" mouthY={15} />
    </g>
  ),
  'majstor-zad': (
    <g>
      <rect x={22} y={30} width={56} height={60} rx={24} fill="#2f8f6a" />
      <circle cx={50} cy={50} r={22} fill="#f2d4a8" />
      <path d="M14 34 Q50 4 86 34 Q50 26 14 34 Z" fill="#1f5f47" />
      <circle cx={50} cy={16} r={4} fill="#e8b93a" />
      <Face x={50} y={49} gap={12} eye={5} mouthY={12} />
      <path d="M31 40 Q38 35 45 40 M55 40 Q62 35 69 40" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M33 62 Q50 98 67 62 Q58 70 50 68 Q42 70 33 62 Z" fill="#f4f1ea" />
      <circle cx={50} cy={84} r={5} fill="#8fe0b8" />
    </g>
  ),
  'kapetanica-bura': (
    <g>
      <path d="M24 52 Q20 80 30 90 L36 60 Z M76 52 Q80 80 70 90 L64 60 Z" fill="#c2452d" />
      <circle cx={50} cy={56} r={27} fill="#f3c9a0" />
      <path d="M18 40 Q50 8 82 40 L78 46 Q50 38 22 46 Z" fill="#1d2f57" />
      <rect x={20} y={40} width={60} height={7} rx={3.5} fill="#f4f4f4" />
      <circle cx={50} cy={27} r={6} fill="#e8b93a" />
      <path d="M50 23 L50 31 M46 27 L54 27" stroke="#1d2f57" strokeWidth={1.8} />
      <Face x={50} y={57} gap={13} eye={5.5} mouthY={12} cheeks="#e9826b" />
    </g>
  ),
  pletilja: (
    <g>
      <path
        d="M30 52 Q14 40 8 28 M29 58 Q10 56 4 48 M30 64 Q12 70 6 80 M33 70 Q20 84 18 94 M70 52 Q86 40 92 28 M71 58 Q90 56 96 48 M70 64 Q88 70 94 80 M67 70 Q80 84 82 94"
        stroke="#4b3478"
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={50} cy={62} r={26} fill="#6f52a8" />
      <circle cx={50} cy={36} r={18} fill="#7d60b6" />
      <Face x={50} y={60} gap={14} eye={6} mouthY={13} cheeks="#f29bc3" />
      <circle cx={41} cy={60} r={9} stroke="#f0c75e" strokeWidth={2.5} fill="none" />
      <circle cx={59} cy={60} r={9} stroke="#f0c75e" strokeWidth={2.5} fill="none" />
    </g>
  ),
  kocko: (
    <g transform="rotate(-7 50 54)">
      <rect x={16} y={22} width={68} height={68} rx={14} fill="#d9d4c3" />
      <rect x={14} y={18} width={68} height={68} rx={14} fill="#fbf8ef" />
      <circle cx={26} cy={30} r={4.5} fill="#d23b3b" />
      <circle cx={70} cy={30} r={4.5} fill={INK} />
      <circle cx={26} cy={74} r={4.5} fill={INK} />
      <circle cx={70} cy={74} r={4.5} fill={INK} />
      <Face x={48} y={48} gap={12} eye={5.5} mouthY={13} cheeks="#f2a08f" />
    </g>
  ),
  zmajko: (
    <g>
      <path d="M50 4 L80 40 L50 40 Z" fill="#f472b6" />
      <path d="M50 4 L20 40 L50 40 Z" fill="#ec4899" />
      <path d="M20 40 L50 78 L50 40 Z" fill="#facc15" />
      <path d="M80 40 L50 78 L50 40 Z" fill="#fbbf24" />
      <path d="M50 4 L50 78 M20 40 L80 40 M50 78 Q40 84 46 90 Q54 94 48 99" stroke="#7c4a1e" strokeWidth={2} fill="none" />
      <path d="M42 82 L49 85.5 L42 89 Z M56 82 L49 85.5 L56 89 Z" fill="#38bdf8" />
      <Face x={50} y={38} gap={12} eye={5.5} mouthY={12} cheeks="#fb7185" />
    </g>
  ),
  zidarka: (
    <g transform="rotate(3 50 60)">
      <rect x={15} y={34} width={72} height={58} rx={10} fill="#8e3a22" />
      <rect x={13} y={31} width={72} height={58} rx={10} fill="#d0643b" />
      <rect x={13} y={31} width={72} height={14} rx={10} fill="#fff" opacity={0.14} />
      <path d="M16 74 L82 74 M34 74 L34 88 M64 74 L64 88" stroke="#a84a2a" strokeWidth={2} />
      <path d="M22 34 Q22 12 50 12 Q78 12 78 34 Z" fill="#f2c53d" />
      <rect x={16} y={31} width={68} height={7} rx={3.5} fill="#e0a820" />
      <rect x={46} y={13} width={8} height={20} rx={3} fill="#ffe07a" />
      <Face x={49} y={53} gap={13} eye={5.5} mouthY={11} cheeks="#f59a7a" />
    </g>
  ),
  // Drvoslav (en Timber), vodič Slagalice: drvena kocka sa zelenim šiltom i olovkom
  stolar: (
    <g transform="rotate(-2 50 60)">
      <rect x={16} y={34} width={70} height={60} rx={11} fill="#7a4a22" />
      <rect x={14} y={31} width={70} height={60} rx={11} fill="#cf9152" />
      <rect x={14} y={31} width={70} height={13} rx={11} fill="#fff" opacity={0.16} />
      <path d="M20 56 C34 52 44 60 60 55 C70 52 76 56 82 54 M20 70 C30 66 42 74 56 69 C66 66 74 71 82 68 M24 83 C36 80 48 86 62 82" stroke="#a8693a" strokeWidth={1.6} fill="none" opacity={0.75} />
      <g transform="translate(58 22) rotate(-17)">
        <rect x={0} y={-4} width={30} height={8} rx={2} fill="#f2c53d" />
        <rect x={0} y={-4} width={6} height={8} rx={2} fill="#e0706a" />
        <path d="M30 -4 L30 4 L38 0 Z" fill="#f3d7a8" />
        <path d="M35 -1.4 L35 1.4 L38 0 Z" fill="#1b1530" />
      </g>
      <path d="M16 36 C18 18 36 12 52 13 C68 14 82 20 84 34 L84 38 L16 38 Z" fill="#3f7350" />
      <rect x={10} y={33} width={52} height={7} rx={3.5} fill="#2f5a3d" />
      <circle cx={50} cy={14} r={3.5} fill="#2f5a3d" />
      <Face x={49} y={56} gap={13} eye={5.5} mouthY={11} cheeks="#e8826a" />
    </g>
  ),
  // Kremen (en Flint), vodič Planinske staze (Ne ljuti se): kremen sa crvenom vunenom kapom, konopcem i štapom
  kremen: (
    <g transform="rotate(2 50 60)">
      <path d="M88 30 L80 96" stroke="#7a4f1d" strokeWidth={4} strokeLinecap="round" />
      <path d="M86 26 L90 20 L91 30 Z" fill="#c9ccd6" />
      <rect x={84} y={36} width={7} height={8} rx={2} fill="#d23a30" />
      <path d="M18 52 C16 38 28 28 46 27 C66 26 84 34 84 52 L85 74 C85 88 72 94 50 94 C28 94 16 88 16 74 Z" fill="#4b4f5e" transform="translate(2 3)" />
      <path d="M18 52 C16 38 28 28 46 27 C66 26 84 34 84 52 L85 74 C85 88 72 94 50 94 C28 94 16 88 16 74 Z" fill="#8f93a3" />
      <path d="M24 46 C30 36 44 32 58 32" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.25} fill="none" />
      <path d="M26 44 L34 38 L38 46 Z M66 40 L74 46 L66 50 Z M70 76 L78 72 L76 82 Z" fill="#6d7180" />
      <path d="M20 60 C34 70 56 80 82 88" stroke="#e08a2e" strokeWidth={4.5} strokeLinecap="round" fill="none" />
      <path d="M22 66 C36 76 56 85 80 93" stroke="#c86f1c" strokeWidth={4.5} strokeLinecap="round" fill="none" />
      <path d="M22 40 C22 18 38 8 52 8 C66 8 80 18 80 40 Z" fill="#d23a30" />
      <path d="M30 22 C40 14 62 14 72 22" stroke="#fff" strokeWidth={4} opacity={0.85} fill="none" />
      <rect x={18} y={36} width={66} height={10} rx={5} fill="#a82a22" />
      <path d="M24 37 L24 45 M34 37 L34 45 M44 37 L44 45 M54 37 L54 45 M64 37 L64 45 M74 37 L74 45" stroke="#d9574d" strokeWidth={1.6} />
      <circle cx={52} cy={7} r={7} fill="#fff" />
      <Face x={50} y={62} gap={13} eye={5.5} mouthY={12} cheeks="#e8826a" />
    </g>
  ),
  // Zuja (en Buzzy), vodič kampanje Med za košnicu (Saće): okrugla žuta pčela sa prugama, krilcima i pipcima
  zuja: (
    <g>
      <ellipse cx={27} cy={34} rx={17} ry={12} fill="#e6f6ff" stroke="#9cc9e6" strokeWidth={2} opacity={0.92} transform="rotate(-28 27 34)" />
      <ellipse cx={73} cy={34} rx={17} ry={12} fill="#e6f6ff" stroke="#9cc9e6" strokeWidth={2} opacity={0.92} transform="rotate(28 73 34)" />
      <path d="M41 30 Q36 16 28 10 M59 30 Q64 16 72 10" stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none" />
      <circle cx={28} cy={10} r={4} fill={INK} />
      <circle cx={72} cy={10} r={4} fill={INK} />
      <path d="M45 89 L50 98 L55 89 Z" fill={INK} />
      <circle cx={51} cy={61} r={32} fill="#c98a0c" />
      <circle cx={50} cy={58} r={32} fill="#f7c51e" />
      <path d="M25 72 Q50 81 75 72" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M35 84 Q50 89 65 84" stroke={INK} strokeWidth={5.5} strokeLinecap="round" fill="none" />
      <ellipse cx={36} cy={38} rx={10} ry={5} fill="#fff" opacity={0.4} transform="rotate(-32 36 38)" />
      <Face x={50} y={52} gap={13} eye={5.5} mouthY={11} cheeks="#f2836b" />
    </g>
  ),
  // Kamenko (en Pebble), vodič Turnira kamenčića (Pet u nizu): okrugao sivi kamenčić sa pjegama, mentol šalom i tirkiznim kamenčićem u ruci
  kamenko: (
    <g>
      <ellipse cx={50} cy={92.5} rx={30} ry={4.5} fill="#00000033" />
      <ellipse cx={51} cy={58} rx={36} ry={34} fill="#55606d" />
      <ellipse cx={49} cy={54} rx={36} ry={33} fill="#8d9aa8" />
      <ellipse cx={42} cy={36} rx={20} ry={10} fill="#fff" opacity={0.22} />
      {[
        [30, 70, 2.2],
        [64, 74, 1.8],
        [70, 40, 1.6],
        [24, 50, 1.4],
        [52, 82, 1.5],
      ].map(([x, y, r]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill="#5f6b78" />
      ))}
      <path d="M18 66 C34 76 66 76 82 66 L84 74 C66 84 34 84 16 74 Z" fill="#1fc7b4" />
      <path d="M26 70 L30 79 M42 74 L44 82 M58 74 L56 82 M72 70 L69 79" stroke="#ff6550" strokeWidth={3.2} fill="none" />
      <path d="M24 72 C20 80 18 88 20 96 L28 95 C27 88 29 80 32 74 Z" fill="#18a898" />
      <path d="M21 88 L28 87 M20 92 L28 91" stroke="#ff6550" strokeWidth={2.4} fill="none" />
      <g transform="translate(80 66) rotate(-14)">
        <circle cx={0} cy={0} r={8} fill="#087065" />
        <circle cx={-0.6} cy={-0.6} r={7.2} fill="#1fc7b4" />
        <path d="M-4 -2 C-2 -5 3 -5 4 -1 C5 2 1 4 -1 2" stroke="#b5fff2" strokeWidth={1.4} fill="none" />
        <circle cx={-2.5} cy={-3} r={1.6} fill="#fff" opacity={0.8} />
      </g>
      <circle cx={80} cy={70} r={4.5} fill="#8d9aa8" />
      <Face x={49} y={48} gap={14} eye={6.5} mouthY={11} cheeks="#e99a8f" />
    </g>
  ),
  // Kreda (en Chalky), vodič Škole iksa i oksa (Iks-oks): komad bijele krede sa okruglim naočalama, crvenom leptir-mašnom i spužvom
  kreda: (
    <g>
      <ellipse cx={50} cy={92} rx={24} ry={4} fill="#00000033" />
      {[
        [16, 30, 2],
        [22, 18, 1.5],
        [84, 22, 1.8],
        [12, 60, 1.3],
      ].map(([x, y, r]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill="#fff" opacity={0.6} />
      ))}
      <g transform="rotate(3.4 50 50)">
        <rect x={28} y={12} width={44} height={80} rx={14} fill="#c9c5b8" />
        <rect x={26} y={10} width={44} height={80} rx={14} fill="#f6f3ea" />
        <rect x={30} y={14} width={10} height={60} rx={5} fill="#fff" opacity={0.7} />
        <path d="M30 80 L66 80 M32 86 L64 86" stroke="#d9d4c6" strokeWidth={1.4} />
        <Face x={50} y={40} gap={20} eye={5.5} mouthY={16} cheeks="#f3a7a0" />
        <circle cx={40} cy={40} r={9} fill="none" stroke="#3b2a1e" strokeWidth={2.4} />
        <circle cx={60} cy={40} r={9} fill="none" stroke="#3b2a1e" strokeWidth={2.4} />
        <path d="M49 40 L51 40" stroke="#3b2a1e" strokeWidth={2.4} />
        <path d="M50 66 L38 60 L38 72 Z M50 66 L62 60 L62 72 Z" fill="#e2453a" />
        <circle cx={50} cy={66} r={3.2} fill="#b3261e" />
      </g>
      <g transform="translate(80 62) rotate(-14)">
        <rect x={-11} y={-8} width={22} height={16} rx={4} fill="#f0b52a" />
        <rect x={-11} y={2} width={22} height={6} rx={2} fill="#3f8a4a" />
        <circle cx={-4} cy={-3} r={1.6} fill="#c98a18" />
        <circle cx={4} cy={-1} r={1.4} fill="#c98a18" />
      </g>
    </g>
  ),
};

/** Nacrtan vodič (SVG). */
export function Guide({ id, size = 96 }: { id: string; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="bob" aria-hidden>
      {ART[id] ?? ART.kazaljka}
    </svg>
  );
}
