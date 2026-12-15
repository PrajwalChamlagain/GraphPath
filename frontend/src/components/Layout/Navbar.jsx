
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import Logo from './Logo'

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Explore', href: '/explore' },
  { label: 'Learn', href: '#features' },
  { label: 'Compare', href: '#features' },
  { label: 'About', href: '#about' },
]

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  const handleNavigate = (label) => {
    setActive(label)
    setMenuOpen(false)
  }

  const renderLink = (link, isActive) => {
    const className = `font-body relative block rounded-md px-4 py-5 text-[15px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7] ${
      isActive ? 'text-[#5B3D91]' : 'text-[#30202F]/80 hover:text-[#8963C7]'
    }`

    const content = (
      <>
        {link.label}
        {isActive && (
          <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[#8963C7]" />
        )}
      </>
    )

    if (link.label === 'Explore') {
      return (
        <Link
          to="/explore"
          onClick={() => handleNavigate(link.label)}
          aria-current={isActive ? 'page' : undefined}
          className={className}
        >
          {content}
        </Link>
      )
    }

    return (
      <a
        href={link.href}
        onClick={() => handleNavigate(link.label)}
        aria-current={isActive ? 'page' : undefined}
        className={className}
      >
        {content}
      </a>
    )
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-2xl border border-[#EADFD6] bg-[#FFFCF8] px-4 shadow-[0_4px_24px_rgba(48,32,47,0.05)] sm:px-6">
        <div className="flex h-16 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
          <Logo />

          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-2 lg:gap-4">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.label

                return (
                  <li key={link.label}>
                    {renderLink(link, isActive)}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:justify-self-end">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-pressed={dark}
              aria-label="Toggle colour theme"
              className="inline-flex h-10 w-12 items-center justify-center rounded-xl border border-[#EADFD6] bg-[#FFF9F3] text-[#30202F] transition-colors hover:border-[#8963C7]/50 hover:bg-[#F3ECFB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7]"
            >
              {dark ? <Moon size={18} /> : <Sun size={18} className="text-[#E8A33D]" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EADFD6] text-[#30202F] transition-colors hover:bg-[#F3ECFB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7] md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            className="border-t border-[#EADFD6] py-3 md:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.label

                return (
                  <li key={link.label}>
                    <Link
                      to={link.label === 'Explore' ? '/explore' : link.label === 'Home' ? '/' : link.href}
                      onClick={() => handleNavigate(link.label)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`font-body block rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                        isActive
                          ? 'bg-[#F3ECFB] text-[#5B3D91]'
                          : 'text-[#30202F]/80 hover:bg-[#F8F2EC]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
