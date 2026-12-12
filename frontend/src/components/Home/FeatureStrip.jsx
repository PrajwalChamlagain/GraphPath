import { BarChart3, BookOpen, Heart, LayoutGrid, Zap } from 'lucide-react'

const FEATURES = [
  { icon: Zap, title: 'Multiple Algorithms', text: 'BFS, DFS, Dijkstra, A*' },
  { icon: BarChart3, title: 'Step-by-Step Visualization', text: 'See how algorithms work' },
  { icon: BookOpen, title: 'Learn with Clarity', text: 'Simple explanations' },
  { icon: LayoutGrid, title: 'Compare Performance', text: 'Metrics & insights' },
  { icon: Heart, title: 'Clean & Modern UI', text: 'A smooth experience' },
]

export default function FeatureStrip() {
  return (
    <section id="features" className="scroll-mt-28" aria-label="Features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-2xl border border-[#EADFD6] bg-[#FFFCF8] px-4 py-3.5 shadow-[0_2px_12px_rgba(48,32,47,0.03)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(48,32,47,0.07)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F1E8FA] text-[#7B55B8]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="font-body block text-[15px] font-semibold leading-tight text-[#30202F]">
                  {title}
                </span>
                <span className="font-body mt-0.5 block text-sm text-[#6E5F6B]">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}