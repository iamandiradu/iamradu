import { useDrawOnView } from '../useDrawOnView'

// Technical drawing of a rubber duck, the FIX|E DUCK mark.
export function DuckSchematic() {
  const ref = useDrawOnView<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      className="duck"
      viewBox="0 0 420 340"
      role="img"
      aria-labelledby="duck-title"
    >
      <title id="duck-title">Blueprint drawing of a rubber duck</title>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>

      <g className="duck-fill">
        <path d="M70 170 C60 140 80 128 102 150 C130 162 170 160 200 150 C250 138 300 170 300 212 C300 260 240 282 170 282 C110 282 70 252 70 212 Z" />
        <circle cx="240" cy="110" r="55" />
        <path className="duck-beak" d="M288 102 C320 96 348 108 342 122 C336 134 310 134 288 128 Z" />
      </g>

      <g className="draw">
        <path pathLength={1} d="M70 170 C60 140 80 128 102 150 C130 162 170 160 200 150 C250 138 300 170 300 212 C300 260 240 282 170 282 C110 282 70 252 70 212 Z" />
        <circle pathLength={1} cx="240" cy="110" r="55" />
        <path pathLength={1} d="M288 102 C320 96 348 108 342 122 C336 134 310 134 288 128" />
        <path pathLength={1} d="M290 115 C310 116 325 116 340 116" />
        <circle pathLength={1} cx="256" cy="96" r="7" />
        <path pathLength={1} d="M150 205 C170 182 222 186 232 212 C210 228 170 228 150 205 Z" />
      </g>

      <g className="draw draw--thin">
        <path pathLength={1} d="M70 312 L342 312" markerStart="url(#arrow)" markerEnd="url(#arrow)" />
        <path pathLength={1} d="M70 290 L70 322 M342 135 L342 322" />
        <path pathLength={1} d="M386 55 L386 282" markerStart="url(#arrow)" markerEnd="url(#arrow)" />
        <path pathLength={1} d="M240 55 L396 55 M300 282 L396 282" />
        <path pathLength={1} d="M256 96 L300 40 L360 40" />
        <path pathLength={1} d="M110 160 L40 110 L10 110" />
      </g>

      <g className="labels">
        <text x="206" y="330" textAnchor="middle">L 272</text>
        <text x="398" y="172" transform="rotate(90 398 172)" textAnchor="middle">H 227</text>
        <text x="302" y="34">Ø14 DEBUG OPTIC</text>
        <text x="10" y="102">FLEX RUBBER</text>
      </g>
    </svg>
  )
}
