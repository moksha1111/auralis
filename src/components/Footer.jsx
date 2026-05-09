const cols = [
  {
    title: 'Auralis',
    links: ['About', 'Atelier', 'Press kit', 'Careers'],
  },
  {
    title: 'Product',
    links: ['A1 Reference', 'Compare', 'Accessories', 'Trade-in'],
  },
  {
    title: 'Support',
    links: ['Service center', 'Warranty', 'Contact', 'Find a dealer'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-bone pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <a href="#hero" className="flex items-center gap-2">
              <span className="block w-2 h-2 rounded-full bg-copper" />
              <span className="font-display text-xl tracking-[0.18em]">AURALIS</span>
            </a>
            <p className="mt-6 max-w-sm text-bone/60 text-[15px] leading-relaxed">
              An audio atelier based in Kyoto and Copenhagen. We design instruments, not accessories.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-bone/40 mb-5">
                {c.title}
              </div>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[14px] text-bone/80 hover:text-copper transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1" />
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pt-6 border-t border-bone/10 gap-4">
          <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-bone/40">
            © 2026 Auralis Audio · Edition 0001
          </div>
          <ul className="flex gap-6 font-mono text-[11px] tracking-[0.25em] uppercase text-bone/50">
            <li><a href="#" className="hover:text-bone">Privacy</a></li>
            <li><a href="#" className="hover:text-bone">Terms</a></li>
            <li><a href="#" className="hover:text-bone">Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
