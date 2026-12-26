// Each building is [width, height, roof]. Rows repeat until they fill WIDTH.
type Roof = "flat" | "step" | "spire" | "tank" | "slant";
type Building = [number, number, Roof];

const WIDTH = 1920;
const BASE = 360;

const far: Building[] = [
  [90, 190, "flat"],
  [70, 260, "step"],
  [110, 170, "flat"],
  [64, 300, "spire"],
  [120, 210, "slant"],
  [80, 240, "flat"],
  [100, 160, "step"],
];
const mid: Building[] = [
  [130, 130, "tank"],
  [90, 200, "step"],
  [150, 110, "flat"],
  [84, 230, "spire"],
  [120, 150, "slant"],
  [110, 95, "tank"],
  [96, 180, "flat"],
];
const near: Building[] = [
  [170, 70, "tank"],
  [120, 120, "flat"],
  [190, 55, "flat"],
  [110, 145, "step"],
  [160, 80, "tank"],
  [140, 100, "slant"],
];

function outline([w, h, roof]: Building, x: number) {
  const top = BASE - h;
  const c = x + w / 2;
  const box = `M${x} ${BASE}V${top}H${x + w}V${BASE}Z`;
  switch (roof) {
    case "step":
      return `${box}M${x + w * 0.18} ${top + 1}V${top - 18}H${x + w * 0.32}V${top - 34}H${x + w * 0.68}V${top - 18}H${x + w * 0.82}V${top + 1}Z`;
    case "spire":
      return `${box}M${x + w * 0.2} ${top + 1}L${c - 3} ${top - 34}V${top - 80}H${c + 3}V${top - 34}L${x + w * 0.8} ${top + 1}Z`;
    case "slant":
      return `${box}M${x} ${top + 1}L${x + w} ${top - 36}V${top + 1}Z`;
    case "tank":
      return `${box}M${c - 17} ${top + 1}V${top - 14}H${c - 20}V${top - 42}L${c} ${top - 56}L${c + 20} ${top - 42}V${top - 14}H${c + 17}V${top + 1}H${c + 13}V${top - 14}H${c - 13}V${top + 1}Z`;
    default:
      return box;
  }
}

function row(buildings: Building[], offset: number) {
  const placed: { building: Building; x: number }[] = [];
  let x = offset;
  for (let i = 0; x < WIDTH; i++) {
    const building = buildings[i % buildings.length];
    placed.push({ building, x });
    x += building[0];
  }
  return placed;
}

const layers = [
  { fill: "var(--far)", items: row(far, -40), lit: false },
  { fill: "var(--mid)", items: row(mid, -70), lit: true },
  { fill: "var(--near)", items: row(near, -20), lit: true },
];

/** Windows sit on a grid; the arithmetic just picks a scattered few to light. */
function windows([w, h]: Building, x: number, seed: number) {
  let d = "";
  for (let r = 0; r * 24 + 30 < h; r++) {
    for (let c = 0; c * 20 + 28 < w; c++) {
      if ((r * 7 + c * 5 + seed * 3) % 11 < 2) {
        d += `M${x + 14 + c * 20} ${BASE - h + 16 + r * 24}h8v11h-8z`;
      }
    }
  }
  return d;
}

export default function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${BASE}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden
    >
      {layers.map(({ fill, items, lit }) => (
        <g key={fill}>
          <path
            d={items.map(({ building, x }) => outline(building, x)).join("")}
            style={{ fill }}
          />
          {lit && (
            <path
              d={items
                .map(({ building, x }, i) => windows(building, x, i))
                .join("")}
              style={{ fill: "var(--window)" }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
