// The round table, seen from above: the product's one piece of brand art.
// Purely decorative: the "Save me a seat" button is the way in.

// Polar placement so chairs sit evenly around the table
const CX = 350; // table center x
const CY = 260; // table center y
const R = 150; // table radius
const D = R + 60; // table center to chair center

export function TableIllustration() {
  return (
    <div aria-hidden="true" className="table-float mx-auto w-full max-w-[22rem] sm:max-w-[30rem] lg:max-w-[34rem]">
      <svg viewBox="0 0 700 520" className="w-full drop-shadow-[0_24px_32px_rgb(92_64_51_/_0.18)]" focusable="false">
        <defs>
          <radialGradient id="table-top" cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f9e6d6" />
          </radialGradient>
        </defs>

        <Chair x={CX} y={CY - D} angle={0} />
        <Chair x={CX + D} y={CY} angle={90} />
        <Chair x={CX} y={CY + D} angle={180} />
        <Chair x={CX - D} y={CY} angle={270} />

        <circle cx={CX} cy={CY} r={R} fill="url(#table-top)" stroke="#e2c2a8" strokeWidth="6" />

        <Plate x={CX} y={CY - 82} />
        <Plate x={CX + 82} y={CY} />
        <Plate x={CX} y={CY + 82} />
        <Plate x={CX - 82} y={CY} />

        {/* a candle in the middle */}
        <circle cx={CX} cy={CY} r="15" fill="#fff4e6" stroke="#e2c2a8" strokeWidth="2" />
        <ellipse cx={CX} cy={CY - 2} rx="5" ry="8" fill="#fbbf24" />
        <ellipse cx={CX} cy={CY} rx="2.5" ry="4" fill="#e11d48" opacity="0.85" />
      </svg>
    </div>
  );
}

function Plate({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="32" fill="#ffffff" stroke="#eadfd5" strokeWidth="2" />
      <circle cx={x} cy={y} r="21" fill="none" stroke="#f3e9e0" strokeWidth="2" />
    </g>
  );
}

function Chair({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) translate(-50, -35)`}>
      <rect x="10" y="10" width="80" height="50" rx="14" fill="#ffe4d6" stroke="#e2c2a8" />
      <rect x="0" y="0" width="100" height="14" rx="6" fill="#f7caa7" stroke="#e2c2a8" />
    </g>
  );
}
