const LEGS =
  "M22 22 L10 12 L4 18 M21 25 L7 23 L2 30 M21 29 L8 33 L5 42 M22 32 L14 41 L12 47";

export function Spider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="2.5">
        <path d={LEGS} />
        <path d={LEGS} transform="matrix(-1 0 0 1 48 0)" />
      </g>
      <ellipse cx="24" cy="30" rx="7" ry="9" fill="var(--accent)" />
      <circle cx="24" cy="18" r="5.5" fill="var(--accent)" />
    </svg>
  );
}

export function CornerWeb({ className = "" }: { className?: string }) {
  const rings = [40, 85, 130, 175, 220];
  const angles = [0, 22.5, 45, 67.5, 90].map((a) => (a * Math.PI) / 180);
  const ring = (r: number) =>
    angles.slice(1).reduce((d, a, i) => {
      const p = angles[i];
      const mx = ((Math.cos(p) + Math.cos(a)) / 2) * r * 0.86;
      const my = ((Math.sin(p) + Math.sin(a)) / 2) * r * 0.86;
      return `${d} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
    }, `M${r} 0`);

  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden
    >
      <g transform="translate(220 0) scale(-1 1)">
        {angles.map((a, i) => (
          <line
            key={i}
            x1="0"
            y1="0"
            x2={(220 * Math.cos(a)).toFixed(1)}
            y2={(220 * Math.sin(a)).toFixed(1)}
          />
        ))}
        {rings.map((r) => (
          <path key={r} d={ring(r)} />
        ))}
      </g>
    </svg>
  );
}

export function NoteArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 6 C 22 2, 42 12, 50 32" />
      <path d="M42 28 L50 33 L53 23" />
    </svg>
  );
}
