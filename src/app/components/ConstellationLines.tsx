export interface LineSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function ConstellationLines({
  lines,
  color = "rgba(181,126,220,0.4)",
  delay = 0,
}: {
  lines: LineSegment[];
  color?: string;
  delay?: number;
}) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="line-glow">
          <feGaussianBlur stdDeviation="0.3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <style>{`
        @keyframes drawLine {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
      {lines.map((line, i) => {
        const len = Math.sqrt(
          Math.pow(line.x2 - line.x1, 2) + Math.pow(line.y2 - line.y1, 2)
        );
        const animDelay = delay + i * 0.5;
        return (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={color}
            strokeWidth="0.18"
            filter="url(#line-glow)"
            strokeDasharray={len}
            strokeDashoffset={len}
            style={{
              animation: `drawLine 1.8s ${animDelay}s ease-out forwards`,
            }}
          />
        );
      })}
    </svg>
  );
}
