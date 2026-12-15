
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Zap } from 'lucide-react'
import GraphIllustration from './GraphIllustration'

export default function HeroSection() {
  return (
    <section id="top" className="scroll-mt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-10 lg:pt-16">
        <div>
          <span className="font-body inline-flex items-center gap-2 rounded-full bg-[#F1E8FA] px-4 py-2 text-sm text-[#4A3566]">
            <Zap size={16} className="fill-[#F5A524] text-[#F5A524]" aria-hidden="true" />
            Interactive Graph Algorithm Visualizer
          </span>

          <h1 className="font-display mt-6 text-[44px] font-medium leading-[1.08] tracking-tight text-[#30202F] sm:text-6xl lg:text-[68px]">
            Understand Algorithms.
            <br />
            Visualize{' '}
            <span className="relative inline-block italic text-[#8963C7]">
              Every
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full"
                viewBox="0 0 160 12"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9 C 40 1, 100 12, 158 3"
                  stroke="#8963C7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            Path.
          </h1>

          <p className="font-body mt-7 max-w-lg text-lg leading-relaxed text-[#30202F]/85">
            Explore graph algorithms like BFS, DFS, Dijkstra and A* through an interactive and
            intuitive visualizer.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/explore"
              className="font-body group inline-flex items-center gap-2 rounded-full bg-[#7B55B8] px-7 py-3.5 text-base font-medium text-white shadow-[0_6px_18px_rgba(137,99,199,0.28)] transition-all hover:bg-[#6B46A6] hover:shadow-[0_8px_22px_rgba(137,99,199,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F3]"
            >
              Explore Now
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href="#features"
              className="font-body inline-flex items-center gap-2 rounded-full border border-[#D9CCC1] bg-transparent px-6 py-3.5 text-sm font-medium text-[#30202F] transition-colors hover:border-[#8963C7]/60 hover:bg-[#F3ECFB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F3]"
            >
              <BookOpen size={17} aria-hidden="true" />
              Learn More
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-160 lg:max-w-none">
          <GraphIllustration />
        </div>
      </div>
    </section>
  )
}
