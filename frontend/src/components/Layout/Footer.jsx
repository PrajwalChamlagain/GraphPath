
import { Link } from 'react-router-dom'
import Logo from './Logo'

const GITHUB_URL = 'https://github.com/RiddhamAcharya/GraphPath'

const FOOTER_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Explore', href: '/explore' },
  { label: 'Learn', href: '#features' },
  { label: 'Compare', href: '#features' },
]

function GithubMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer id="about" className="scroll-mt-28 border-t border-[#EADFD6] bg-[#FFFCF8]/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="font-body mt-4 max-w-sm text-sm leading-relaxed text-[#6E5F6B]">
              GraphPath is an interactive visualizer that helps you understand how graph algorithms
              find their way, one step at a time.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-[#30202F]">
              Navigate
            </h3>

            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  {link.label === 'Explore' ? (
                    <Link
                      to="/explore"
                      className="font-body text-sm text-[#6E5F6B] transition-colors hover:text-[#8963C7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7]"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="font-body text-sm text-[#6E5F6B] transition-colors hover:text-[#8963C7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7]"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-[#30202F]">
              Project
            </h3>

            <a
              href={GITHUB_URL || '#about'}
              {...(GITHUB_URL ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              title={GITHUB_URL ? 'View on GitHub' : 'Repository link coming soon'}
              className="font-body mt-4 inline-flex items-center gap-2 rounded-full border border-[#EADFD6] bg-[#FFFCF8] px-4 py-2 text-sm text-[#30202F] transition-colors hover:border-[#8963C7]/50 hover:text-[#8963C7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7]"
            >
              <GithubMark />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#EADFD6] pt-6">
          <p className="font-body text-xs text-[#6E5F6B]">
            © {new Date().getFullYear()} GraphPath. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
