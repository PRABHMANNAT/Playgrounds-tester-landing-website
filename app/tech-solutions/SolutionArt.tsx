// A small set of screen prints, drawn on the same grid as the stamp covers.
function Editor() {
  return (
    <g transform="rotate(-7 200 110)">
      <rect x="100" y="48" width="204" height="134" rx="9" fill="#17283f" />
      <rect x="92" y="40" width="204" height="134" rx="9" fill="#fbf8ee" />
      <path d="M92 65H296M134 65V174" />
      <path d="M102 78H122M102 87H117M102 96H120M102 105H114" strokeWidth="3" />
      {[104, 115, 126].map(x => <circle key={x} cx={x} cy="53" r="2.5" fill="#3968eb" />)}
      <path d="M152 93H194M152 104H181M152 115H166M152 126H183M152 137H174M152 148H193" stroke="#3560e2" strokeWidth="5" />
      <g transform="rotate(13 250 94)">
        <rect x="203" y="76" width="112" height="78" rx="6" fill="#17283f" />
        <rect x="199" y="71" width="112" height="78" rx="6" fill="#3f69ee" />
        <path d="M233 96L218 110L233 124M277 96L292 110L277 124M261 89L248 131" stroke="#fffef6" strokeWidth="6" />
      </g>
      <path fill="#fffef6" d="M195 135L199 175L210 164L221 184L230 179L219 159L235 158Z" />
    </g>
  );
}

function Inspection() {
  return (
    <g>
      <g transform="rotate(-10 178 106)">
        <rect x="109" y="35" width="139" height="154" rx="6" fill="#ff9a54" />
        <rect x="102" y="29" width="139" height="154" rx="6" fill="#fff9ee" />
        <path d="M119 46H171M119 51H144" strokeWidth="3" />
        {[73, 98, 123, 148].map(y => <g key={y} transform={`translate(119 ${y})`}>
          <rect width="12" height="12" rx="2" fill="#ffd1a1" />
          <path d="M2 5L6 9L13 -2M23 3H87M23 10H69" />
        </g>)}
      </g>
      <g transform="rotate(-50 223 92)">
        <rect x="214" y="144" width="18" height="30" fill="#fff9ee" />
        <rect x="209" y="163" width="28" height="59" rx="9" fill="#242936" />
        <path d="M216 171V210" stroke="#fff9ee" />
      </g>
      <circle cx="223" cy="92" r="60" fill="#f5873b" />
      <circle cx="223" cy="92" r="51" fill="#fff3d9" />
      <path d="M184 89A41 41 0 0 1 217 52" stroke="white" strokeWidth="6" />
      <g transform="rotate(13 223 92)" strokeWidth="3">
        <path d="M215 76L208 63M231 76L238 63M209 91L198 83M209 98H194M209 105L197 116M237 91L248 83M237 98H252M237 105L249 116" />
        <circle cx="223" cy="84" r="12" fill="#242936" />
        <rect x="205" y="84" width="36" height="36" rx="15" fill="#ff7134" />
        <path d="M223 86V119" />
      </g>
    </g>
  );
}

function Growth() {
  return (
    <g>
      <path d="M69 166H336M69 174H336" strokeWidth="1" />
      {[32, 57, 85, 118].map((height, i) => (
        <g key={height} transform={`translate(${90 + 56*i} 166)`}>
          <path d={`M0 0V-${height}l12 -9h36v${height}l-12 9Z`} fill={i === 3 ? "#38b687" : "#fffdf4"} />
          <path d={`M36 0V-${height}l12 -9v${height}Z`} fill="#174841" />
          <path d={`M0 -${height}H36`} />
          {Array.from({ length: Math.floor(height / 6) }, (_, n) =>
            <path key={n} d={`M3 -${4 + n * 6}h30`} strokeWidth=".6" opacity=".5" />)}
        </g>
      ))}
      <path d="M79 102L153 58L161 74L238 23L226 59L219 48L155 94L147 78L86 117Z" fill="#0c9569" />
      <path d="M311 51Q311 71 328 71Q311 71 311 91Q311 71 294 71Q311 71 311 51Z" fill="#fffdf4" />
    </g>
  );
}

const illustrations = { editor: Editor, inspection: Inspection, growth: Growth };

export default function SolutionArt({ name }: { name: keyof typeof illustrations }) {
  const Illustration = illustrations[name];
  return (
    <svg viewBox="0 0 400 208" aria-hidden="true" stroke="#162436" strokeWidth="2.2"
      fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Illustration />
    </svg>
  );
}
