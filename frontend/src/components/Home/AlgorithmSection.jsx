import AlgorithmCard from './AlgorithmCard'
import {
  AStarIllustration,
  BfsIllustration,
  DfsIllustration,
  DijkstraIllustration,
} from './AlgorithmIllustrations'

const ALGORITHMS = [
  {
    name: 'BFS',
    subtitle: 'Breadth-First Search',
    description: 'Explore nodes level by level.',
    Illustration: BfsIllustration,
  },
  {
    name: 'DFS',
    subtitle: 'Depth-First Search',
    description: 'Go as deep as possible.',
    Illustration: DfsIllustration,
  },
  {
    name: 'Dijkstra',
    subtitle: 'Shortest Path',
    description: 'Find the optimal path.',
    Illustration: DijkstraIllustration,
  },
  {
    name: 'A*',
    subtitle: 'Heuristic Search',
    description: 'Smarter, faster search.',
    Illustration: AStarIllustration,
  },
]

export default function AlgorithmSection() {
  return (
    <section id="algorithms" className="scroll-mt-28 pb-20 pt-16" aria-labelledby="algorithms-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-14 bg-[#D9CCE9]" />
            <svg width="16" height="16" viewBox="-12 -12 24 24">
              <path d="M0,-12 Q0,0 12,0 Q0,0 0,12 Q0,0 -12,0 Q0,0 0,-12Z" fill="#8963C7" />
            </svg>
            <span className="h-px w-14 bg-[#D9CCE9]" />
          </div>
          <h2
            id="algorithms-heading"
            className="font-display mt-4 text-3xl font-medium tracking-tight text-[#30202F] sm:text-4xl"
          >
            Supported Algorithms
          </h2>
          <p className="font-body mt-2 text-[15px] text-[#6E5F6B]">
            Explore the most important graph algorithms.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ALGORITHMS.map((algo) => (
            <AlgorithmCard key={algo.name} {...algo} />
          ))}
        </div>
      </div>
    </section>
  )
}