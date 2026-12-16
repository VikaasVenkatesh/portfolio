// Decorative palm fronds and monstera leaves, drawn as SVG paths at build time.

type Pt = [number, number];

function frondPath(length: number, bend: number, leaflets: number): string {
  // Stem is a quadratic curve from (0,0) to (length, bend).
  const p0: Pt = [0, 0];
  const p1: Pt = [length * 0.5, -bend * 0.4];
  const p2: Pt = [length, bend];
  const at = (t: number): Pt => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
  ];
  const tangent = (t: number): Pt => {
    const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const m = Math.hypot(dx, dy);
    return [dx / m, dy / m];
  };
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = `M0 0 Q${r(p1[0])} ${r(p1[1])} ${r(p2[0])} ${r(p2[1])}`;
  for (let i = 0; i < leaflets; i++) {
    const t = 0.1 + (0.86 * i) / (leaflets - 1);
    const [x, y] = at(t);
    const [tx, ty] = tangent(t);
    const len = length * 0.42 * Math.sin(Math.PI * (0.18 + t * 0.78));
    for (const side of [1, -1]) {
      const a = side * 0.95; // leaflet angle from the stem, radians
      const dx = tx * Math.cos(a) - ty * Math.sin(a);
      const dy = tx * Math.sin(a) + ty * Math.cos(a);
      // Leaflets droop a little toward the stem's outer side.
      const tipX = x + dx * len + tx * len * 0.35;
      const tipY = y + dy * len + len * 0.18;
      const w = len * 0.13;
      const nx = -dy * w;
      const ny = dx * w;
      const mx = (x + tipX) / 2;
      const my = (y + tipY) / 2;
      d += ` M${r(x)} ${r(y)} Q${r(mx + nx)} ${r(my + ny)} ${r(tipX)} ${r(tipY)} Q${r(mx - nx)} ${r(my - ny)} ${r(x)} ${r(y)}Z`;
    }
  }
  return d;
}

const FROND_A = frondPath(260, 60, 16);
const FROND_B = frondPath(200, 80, 13);

export function PalmCorner({
  className = "",
  color = "currentColor",
  flip = false,
}: {
  className?: string;
  color?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-20 -40 300 260"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g fill={color} stroke={color} strokeWidth="2.2" strokeLinecap="round">
        <g className="frond" style={{ transformOrigin: "0 0", ["--sway" as string]: "4deg" }}>
          <path d={FROND_A} transform="rotate(18)" />
        </g>
        <g className="frond" style={{ transformOrigin: "0 0", ["--sway" as string]: "-3deg" }}>
          <path d={FROND_B} transform="rotate(52)" opacity="0.85" />
        </g>
        <g className="frond" style={{ transformOrigin: "0 0", ["--sway" as string]: "2.5deg" }}>
          <path d={FROND_B} transform="rotate(-6) scale(0.8)" opacity="0.7" />
        </g>
      </g>
    </svg>
  );
}

/** A monstera leaf with its characteristic slits and holes. */
export function Monstera({
  id,
  className = "",
  color = "currentColor",
}: {
  id: string;
  className?: string;
  color?: string;
}) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 200 200" className={className}>
      <defs>
        <mask id={id}>
          <rect width="200" height="200" fill="white" />
          <g stroke="black" strokeWidth="7" strokeLinecap="round" fill="none">
            <path d="M100 110 L40 62" />
            <path d="M100 118 L30 112" />
            <path d="M100 128 L44 160" />
            <path d="M104 108 L160 58" />
            <path d="M104 118 L172 108" />
            <path d="M104 128 L156 162" />
          </g>
          <g fill="black">
            <ellipse cx="72" cy="96" rx="7" ry="4" transform="rotate(30 72 96)" />
            <ellipse cx="132" cy="94" rx="7" ry="4" transform="rotate(-30 132 94)" />
            <ellipse cx="70" cy="138" rx="6" ry="3.5" transform="rotate(-20 70 138)" />
            <ellipse cx="134" cy="138" rx="6" ry="3.5" transform="rotate(20 134 138)" />
          </g>
        </mask>
      </defs>
      <g fill={color} mask={`url(#${id})`}>
        <path d="M100 196 C96 180 98 172 100 166 C40 170 8 130 12 92 C16 46 60 14 102 16 C148 18 190 52 188 98 C186 138 152 170 100 166" />
      </g>
      <path d="M100 196 C100 150 101 80 102 22" stroke={color} strokeWidth="3" fill="none" opacity="0.6" />
    </svg>
  );
}
