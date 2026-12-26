const LEGS =
  "M22 22 L10 12 L4 18 M21 25 L7 23 L2 30 M21 29 L8 33 L5 42 M22 32 L14 41 L12 47";

export function Spider({
  className = "",
  body = "var(--accent)",
}: {
  className?: string;
  body?: string;
}) {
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
      <ellipse cx="24" cy="30" rx="7" ry="9" fill={body} />
      <circle cx="24" cy="18" r="5.5" fill={body} />
    </svg>
  );
}

const point = (r: number, a: number) =>
  `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;

/** One path holding a web's spokes plus the threads sagging between them. */
function webPath(angles: number[], rings: number[], reach: number) {
  const spokes = angles.map((a) => `M0 0 L${point(reach, a)}`).join(" ");
  const threads = rings
    .map((r) =>
      angles.reduce((d, a, i) => {
        if (i === 0) return `M${point(r, a)}`;
        const middle = (angles[i - 1] + a) / 2;
        return `${d} Q${point(r * 0.84, middle)} ${point(r, a)}`;
      }, ""),
    )
    .join(" ");
  return `${spokes} ${threads}`;
}

const cornerAngles = [0, 13, 27, 40, 53, 66, 78, 90].map(
  (a) => (a * Math.PI) / 180,
);
const cornerWeb = webPath(
  cornerAngles,
  [50, 105, 170, 245, 330, 425, 530],
  530,
);

/** Quarter web that hangs from the top right corner of its container. */
export function CornerWeb({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 530 530"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d={cornerWeb} transform="translate(530 0) scale(-1 1)" />
    </svg>
  );
}

const splatAngles = Array.from({ length: 10 }, (_, i) => (i * Math.PI) / 5);
splatAngles.push(Math.PI * 2);
const splatWeb = webPath(splatAngles, [18, 38, 60, 82], 100);

/** Full round web, used when someone clicks the hero. */
export function RoundWeb({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-102 -102 204 204"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden
    >
      <path d={splatWeb} />
    </svg>
  );
}
