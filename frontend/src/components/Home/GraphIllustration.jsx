const NODES = {
  S: { x: 80, y: 250 },
  A: { x: 250, y: 110 },
  B: { x: 400, y: 50 },
  C: { x: 330, y: 200 },
  D: { x: 255, y: 305 },
  E: { x: 480, y: 270 },
  F: { x: 575, y: 125 },
  H: { x: 410, y: 395 },
  G: { x: 600, y: 295 },
}

const EDGES = [
  ['S', 'A'],
  ['S', 'D'],
  ['A', 'C'],
  ['A', 'B'],
  ['B', 'C'],
  ['B', 'F'],
  ['B', 'E'],
  ['C', 'D'],
  ['C', 'E'],
  ['D', 'H'],
  ['H', 'E'],
  ['E', 'F'],
  ['E', 'G'],
  ['F', 'G'],
]

const PATH = ['S', 'D', 'C', 'E', 'G']
const PATH_EDGES = PATH.slice(1).map((n, i) => [PATH[i], n])

const isPathEdge = (a, b) =>
  PATH_EDGES.some(([p, q]) => (p === a && q === b) || (p === b && q === a))

function Sparkle({ x, y, size = 1, color = '#6B46B0', opacity = 1 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      d="M0,-12 Q0,0 12,0 Q0,0 0,12 Q0,0 -12,0 Q0,0 0,-12Z"
      fill={color}
      opacity={opacity}
    />
  )
}

export default function GraphIllustration() {
  return (
    <svg
      viewBox="0 0 680 480"
      className="h-auto w-full"
      role="img"
      aria-label="A graph with a highlighted shortest path from start node S to goal node G"
    >
      {/* Soft background blob */}
      <path
        d="M130 120 C190 40 330 20 450 40 C560 58 660 130 650 250 C642 350 560 440 440 450 C330 460 250 400 170 380 C90 360 40 290 60 220 C70 175 95 150 130 120Z"
        fill="#EFE6FA"
        opacity="0.85"
      />
      <path
        d="M170 140 C230 80 340 70 440 90 C530 108 600 170 595 250 C590 330 520 400 430 405 C340 410 260 370 200 340 C140 310 110 250 125 200 C132 175 148 158 170 140Z"
        fill="#F6F0FC"
        opacity="0.9"
      />

      {/* Dashed decorative outlines */}
      <path
        d="M40 300 C20 230 70 170 130 150"
        fill="none"
        stroke="#CDBBE8"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
      <path
        d="M470 455 C560 450 640 400 660 330"
        fill="none"
        stroke="#CDBBE8"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />

      {/* Sparkles */}
      <Sparkle x={90} y={70} size={1.1} />
      <Sparkle x={70} y={400} size={0.8} color="#8963C7" opacity={0.7} />
      <Sparkle x={655} y={95} size={0.8} color="#F0B97A" opacity={0.8} />

      {/* Edges */}
      <g strokeLinecap="round">
        {EDGES.map(([a, b]) => {
          if (isPathEdge(a, b)) return null
          return (
            <line
              key={`${a}-${b}`}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              stroke="#B9A2E0"
              strokeWidth="1.6"
              opacity="0.8"
            />
          )
        })}
        {PATH_EDGES.map(([a, b]) => (
          <line
            key={`path-${a}-${b}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="#8963C7"
            strokeWidth="5"
          />
        ))}
      </g>

      {/* Regular nodes */}
      {Object.entries(NODES).map(([id, { x, y }]) => {
        if (id === 'S' || id === 'G') return null
        const onPath = PATH.includes(id)
        return (
          <circle
            key={id}
            cx={x}
            cy={y}
            r={onPath ? 19 : 18}
            fill={onPath ? '#A98BDB' : '#CDB9EE'}
            stroke="#8963C7"
            strokeWidth="1.8"
          />
        )
      })}

      {/* Start and goal nodes with halos */}
      {['S', 'G'].map((id) => (
        <g key={id}>
          <circle cx={NODES[id].x} cy={NODES[id].y} r="46" fill="#8963C7" opacity="0.14" />
          <circle cx={NODES[id].x} cy={NODES[id].y} r="34" fill="#8963C7" opacity="0.18" />
          <circle cx={NODES[id].x} cy={NODES[id].y} r="26" fill="#8963C7" stroke="#6B46B0" strokeWidth="1.5" />
          <text
            x={NODES[id].x}
            y={NODES[id].y + 1}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="500"
            fontFamily="'Inter', system-ui, sans-serif"
          >
            {id}
          </text>
        </g>
      ))}

      {/* Small burst marks near the goal */}
      <g stroke="#6B46B0" strokeWidth="2.5" strokeLinecap="round" opacity="0.8">
        <line x1="640" y1="215" x2="640" y2="232" />
        <line x1="662" y1="225" x2="670" y2="238" />
        <line x1="668" y1="258" x2="680" y2="262" />
      </g>
    </svg>
  )
}