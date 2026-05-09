import { useState } from 'react'
import useInView from '../hooks/useInView.js'

const editions = [
  {
    id: 'graphite',
    name: 'Graphite',
    price: '$899',
    swatch: 'bg-ink',
    desc: 'Brushed graphite over titanium. The reference.',
  },
  {
    id: 'silver',
    name: 'Polished Silver',
    price: '$899',
    swatch: 'bg-mute',
    desc: 'Mirror-polished aluminum, hand-finished.',
  },
  {
    id: 'copper',
    name: 'Copper · Limited',
    price: '$1,250',
    swatch: 'bg-copper',
    desc: 'Numbered run of 500. Solid copper accents.',
  },
]

export default function PreOrder() {
  const [ref, inView] = useInView()
  const [picked, setPicked] = useState('graphite')
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="preorder" className="relative py-28 md:py-40 bg-bone overflow-hidden">
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div ref={ref} className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className={`fade-up ${inView ? 'visible' : ''} text-center mb-16`}>
          <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink/50 mb-4">
            06 · Reservation
          </div>
          <h2 className="font-display font-light text-5xl md:text-7xl leading-[0.95] tracking-tightest mb-6">
            Be among the first<br />
            <em className="italic font-normal text-copper">to hear it.</em>
          </h2>
          <p className="text-ink/70 max-w-xl mx-auto">
            First shipments arrive Q3 2026. Pre-orders ship in the order received. A $100 deposit holds your unit; cancel any time before shipment.
          </p>
        </div>

        <div className={`fade-up ${inView ? 'visible' : ''} grid md:grid-cols-3 gap-4 mb-10`}>
          {editions.map((ed) => (
            <button
              key={ed.id}
              type="button"
              onClick={() => setPicked(ed.id)}
              className={`text-left p-6 rounded-xl border transition-all ${
                picked === ed.id
                  ? 'border-ink bg-ink text-bone'
                  : 'border-ink/15 bg-cream/40 hover:border-ink/40'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className={`block w-5 h-5 rounded-full ${ed.swatch} ring-2 ring-offset-2 ${picked === ed.id ? 'ring-copper ring-offset-ink' : 'ring-transparent'}`} />
                <span className="font-display text-xl">{ed.name}</span>
              </div>
              <div className={`text-sm leading-relaxed ${picked === ed.id ? 'text-bone/70' : 'text-ink/65'}`}>
                {ed.desc}
              </div>
              <div className={`mt-6 font-mono text-[12px] tracking-[0.25em] uppercase ${picked === ed.id ? 'text-copper' : 'text-ink'}`}>
                {ed.price}
              </div>
            </button>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className={`fade-up ${inView ? 'visible' : ''} flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto`}
        >
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="flex-1 h-14 px-5 rounded-full bg-bone border border-ink/15 text-ink placeholder:text-ink/40 focus:outline-none focus:border-ink transition-colors"
          />
          <button
            type="submit"
            className="h-14 px-7 rounded-full bg-ink text-bone font-medium tracking-wide hover:bg-graphite transition-colors"
          >
            {submitted ? 'Reservation received ✓' : 'Reserve now'}
          </button>
        </form>

        <div className={`fade-up ${inView ? 'visible' : ''} mt-8 text-center font-mono text-[11px] tracking-[0.25em] uppercase text-ink/50`}>
          Free worldwide shipping · 30-day home audition · Lifetime service
        </div>
      </div>
    </section>
  )
}
