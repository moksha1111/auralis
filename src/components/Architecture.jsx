import useInView from '../hooks/useInView.js'

const points = [
  {
    n: '01',
    title: 'Beryllium Diaphragm',
    body: 'A 42 mm dome of vapor-deposited beryllium — 4× more rigid than aluminum at half the weight. Transients arrive intact; no overshoot, no smear.',
  },
  {
    n: '02',
    title: 'Asymmetric Acoustic Chamber',
    body: 'Two interlocked resonance volumes tuned by ear over 1,400 listening hours, then verified by laser interferometry to ±0.3 dB.',
  },
  {
    n: '03',
    title: 'Magnetic Suspension',
    body: 'A neodymium array suspends the voice coil without mechanical contact, eliminating the dominant source of distortion below 200 Hz.',
  },
  {
    n: '04',
    title: 'Thermal Copper Bridge',
    body: 'Hand-wound copper dissipates voice-coil heat across the chassis, holding driver temperature within 2 °C even at reference levels.',
  },
]

export default function Architecture() {
  const [ref, inView] = useInView()

  return (
    <section id="architecture" className="relative py-28 md:py-40 bg-bone">
      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-10">
        <div className={`fade-up ${inView ? 'visible' : ''} grid grid-cols-12 gap-6 mb-16 md:mb-24`}>
          <div className="col-span-12 md:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink/50 mb-4">
              02 · Architecture
            </div>
            <h2 className="font-display font-light text-5xl md:text-6xl leading-[0.95] tracking-tightest">
              Built like an instrument, not a gadget.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 self-end text-base text-ink/70 leading-relaxed">
            Every part of the A1 was redesigned from a blank sheet. The result is a headphone whose components are tuned to one another the way string and bridge are tuned on a violin.
          </div>
        </div>

        <ol className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {points.map((p, i) => (
            <li
              key={p.n}
              className={`fade-up ${inView ? 'visible' : ''} relative pl-12`}
              style={{ transitionDelay: `${120 * i}ms` }}
            >
              <div className="absolute left-0 top-1 font-mono text-[11px] tracking-[0.3em] text-copper">
                {p.n}
              </div>
              <h3 className="font-display text-2xl md:text-[28px] leading-tight mb-3">
                {p.title}
              </h3>
              <p className="text-[15px] text-ink/70 leading-relaxed max-w-md">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
