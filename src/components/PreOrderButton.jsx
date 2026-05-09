import { useEffect, useState } from 'react'

export default function PreOrderButton() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 280)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#preorder"
      aria-label="Pre-order Auralis A1"
      className={`fixed z-50 bottom-6 right-6 md:bottom-10 md:right-10 group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-ink text-bone shadow-[0_18px_50px_-12px_rgba(0,0,0,0.45)] transition-all duration-500 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
      } hover:bg-graphite`}
    >
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper">
        Reserve
      </span>
      <span className="text-[14px] tracking-wide">Pre-order · $899</span>
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-bone text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:rotate-[-12deg]">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  )
}
