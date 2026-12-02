/** Os "Viras": cartinhas de baralho com cara, braços e pernas (mesmo desenho do app). */
type Face = "feliz" | "pisca" | "uau" | "topa";
type Arms = "cima" | "aceno" | "baixo";

const INK = "#111111";
const line = { stroke: INK, strokeWidth: 5, fill: "none", strokeLinecap: "round" as const };

function Eye({ x, y, wink }: { x: number; y: number; wink?: boolean }) {
  if (wink) return <path d={`M${x - 8} ${y} q8 -8 16 0`} {...line} />;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={6.5} ry={9} fill={INK} />
      <circle cx={x + 2} cy={y - 3} r={2.4} fill="#fff" />
    </g>
  );
}

function FaceShape({ face }: { face: Face }) {
  if (face === "pisca")
    return (
      <g>
        <Eye x={36} y={58} wink />
        <Eye x={64} y={58} />
        <path d="M36 80 q14 12 28 0" {...line} />
        <path d="M52 84 q6 14 12 2" fill="#E8332A" stroke={INK} strokeWidth={3} />
      </g>
    );
  if (face === "uau")
    return (
      <g>
        <path d="M28 44 l14 -4 M58 40 l14 4" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <Eye x={36} y={60} />
        <Eye x={64} y={60} />
        <ellipse cx={50} cy={84} rx={8} ry={10} fill={INK} />
      </g>
    );
  if (face === "topa")
    return (
      <g>
        <Eye x={37} y={58} />
        <Eye x={63} y={58} />
        <path d="M38 80 q16 8 26 -6" {...line} />
        <circle cx={26} cy={74} r={6} fill="#FF6FAE" opacity={0.6} />
        <circle cx={74} cy={74} r={6} fill="#FF6FAE" opacity={0.6} />
      </g>
    );
  return (
    <g>
      <Eye x={36} y={58} />
      <Eye x={64} y={58} />
      <path d="M34 78 q16 18 32 0 Z" fill={INK} />
      <path d="M40 84 q10 8 20 0" fill="#FF6FAE" />
    </g>
  );
}

function ArmShapes({ arms }: { arms: Arms }) {
  if (arms === "cima")
    return (
      <g>
        <path d="M8 70 q-14 -20 -6 -38" {...line} />
        <circle cx={2} cy={30} r={6} fill={INK} />
        <path d="M92 70 q14 -20 6 -38" {...line} />
        <circle cx={98} cy={30} r={6} fill={INK} />
      </g>
    );
  if (arms === "aceno")
    return (
      <g>
        <path d="M92 74 q18 -10 14 -32" {...line} />
        <circle cx={106} cy={40} r={6} fill={INK} />
        <path d="M8 80 q-12 8 -10 22" {...line} />
        <circle cx={-2} cy={104} r={6} fill={INK} />
      </g>
    );
  return (
    <g>
      <path d="M8 80 q-12 8 -10 22" {...line} />
      <circle cx={-2} cy={104} r={6} fill={INK} />
      <path d="M92 80 q12 8 10 22" {...line} />
      <circle cx={102} cy={104} r={6} fill={INK} />
    </g>
  );
}

export function Mascot({
  color,
  face = "feliz",
  arms = "baixo",
  width = 110,
  rotate = 0,
  className,
}: {
  color: string;
  face?: Face;
  arms?: Arms;
  width?: number;
  rotate?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={width}
      height={Math.round((width * 160) / 130)}
      viewBox="-15 -5 130 160"
      style={{ transform: `rotate(${rotate}deg)`, flexShrink: 0 }}
    >
      <path d="M36 136 v12 M64 136 v12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M28 149 h12 M58 149 h12" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <ArmShapes arms={arms} />
      <rect x={6} y={4} width={88} height={132} rx={18} fill={color} stroke={INK} strokeWidth={5} />
      <text x={16} y={30} fontSize={20} fontWeight={800} fill={INK} fontFamily="var(--font-display)">
        V
      </text>
      <FaceShape face={face} />
    </svg>
  );
}
