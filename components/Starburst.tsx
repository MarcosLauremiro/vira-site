/** Explosão estrelada (decoração) desenhada em SVG. */
export function Starburst({ color, size = 420, points = 16, className = "" }: { color: string; size?: number; points?: number; className?: string }) {
  const c = 50;
  const pts = Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 38;
    const a = (Math.PI * i) / points - Math.PI / 2;
    return `${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <svg aria-hidden="true" className={className} width={size} height={size} viewBox="-2 -2 104 104">
      <polygon points={pts} fill={color} stroke="#111111" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
}
