const EDGE = '#B9A2E0'
const NODE_FILL = '#CDB9EE'
const NODE_STROKE = '#8963C7'

function Node({ x, y, r = 7, strong = false }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={strong ? '#A98BDB' : NODE_FILL}
      stroke={NODE_STROKE}
      strokeWidth="1.5"
    />
  )
}

function Edges({ lines }) {
  return (
    <g stroke={EDGE} strokeWidth="1.4" strokeLinecap="round">
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
    </g>
  )
}

export function BfsIllustration() {
  const nodes = [
    [48, 14],
    [78, 10],
    [14, 42],
    [50, 54],
    [12, 82],
  ]
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
      <Edges
        lines={[
          [48, 14, 78, 10],
          [78, 10, 50, 54],
          [48, 14, 14, 42],
          [14, 42, 12, 82],
          [50, 54, 12, 82],
          [50, 54, 48, 14],
        ]}
      />
      {nodes.map(([x, y], i) => (
        <Node key={i} x={x} y={y} />
      ))}
    </svg>
  )
}

export function DfsIllustration() {
  const nodes = [
    [48, 12],
    [26, 44],
    [68, 44],
    [10, 82],
    [38, 82],
    [56, 82],
    [86, 82],
  ]
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
      <Edges
        lines={[
          [48, 12, 26, 44],
          [48, 12, 68, 44],
          [26, 44, 10, 82],
          [26, 44, 38, 82],
          [68, 44, 56, 82],
          [68, 44, 86, 82],
        ]}
      />
      {nodes.map(([x, y], i) => (
        <Node key={i} x={x} y={y} />
      ))}
    </svg>
  )
}

export function DijkstraIllustration() {
  const label = { fontSize: 9, fill: '#6E5F6B', fontFamily: 'Inter, sans-serif' }
  return (
    <svg viewBox="0 0 110 96" className="h-full w-full" aria-hidden="true">
      <Edges
        lines={[
          [14, 42, 56, 16],
          [56, 16, 96, 40],
          [14, 42, 56, 84],
          [56, 84, 96, 40],
        ]}
      />
      <text x="26" y="22" {...label}>4</text>
      <text x="82" y="18" {...label}>1</text>
      <text x="30" y="72" {...label}>1</text>
      <text x="82" y="72" {...label}>2</text>
      <Node x={14} y={42} strong />
      <Node x={56} y={16} />
      <Node x={96} y={40} strong />
      <Node x={56} y={84} />
    </svg>
  )
}

export function AStarIllustration() {
  const pts = [14, 48, 82]
  const lines = []
  pts.forEach((a) => {
    lines.push([a, pts[0], a, pts[2]])
    lines.push([pts[0], a, pts[2], a])
  })
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
      <Edges lines={lines} />
      {pts.map((y) =>
        pts.map((x) => <Node key={`${x}-${y}`} x={x} y={y} r={7} />)
      )}
    </svg>
  )
}