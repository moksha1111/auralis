import { useEffect, useState } from 'react'

const links = [
  { label: 'Headphones', href: '#hero' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Acoustics', href: '#acoustics' },
  { label: 'Specs', href: '#specs' },
  { label: 'Reviews', href: '#press' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-bone/80 backdrop-blur-md border-b border-ink/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="block w-2 h-2 rounded-full bg-copper" />
          <span className="font-display text-[18px] tracking-[0.18em] font-medium text-ink">
            AURALIS
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[13px] tracking-wide text-ink/70 hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            className="hidden md:flex w-9 h-9 items-center justify-center rounded-full hover:bg-ink/5 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
          <a
            href="#preorder"
            className="hidden md:inline-flex items-center justify-center h-9 px-4 rounded-full bg-ink text-bone text-[12.5px] tracking-wide hover:bg-graphite transition-colors"
          >
            Buy
          </a>
          {/* Mobile hamburger */}
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-ink/5"
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-5 bg-ink transition-transform ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
              <span className={`block h-px w-5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-5 bg-ink transition-transform ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${open ? 'max-h-96' : 'max-h-0'} bg-bone border-t border-ink/10`}>
        <ul className="px-6 py-6 space-y-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-base tracking-wide text-ink/80"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#preorder"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-ink text-bone text-sm tracking-wide"
            >
              Pre-order
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
