import useInView from '../hooks/useInView.js'

const groups = [
  {
    title: 'Drivers',
    rows: [
      ['Type', '42 mm vapor-deposited beryllium dome'],
      ['Frequency response', '6 Hz – 48 kHz'],
      ['Total harmonic distortion', '< 0.05% @ 1 kHz, 90 dB SPL'],
      ['Sensitivity', '108 dB / mW'],
      ['Impedance', '32 Ω'],
    ],
  },
  {
    title: 'Materials',
    rows: [
      ['Headband', 'Grade-5 titanium · brushed graphite'],
      ['Earcup', 'CNC anodized aluminum'],
      ['Cushion', 'Memory protein-leather, replaceable'],
      ['Cable', 'OFC copper, 1.5 m + 3.0 m, USB-C'],
    ],
  },
  {
    title: 'Connectivity',
    rows: [
      ['Wireless', 'Bluetooth 5.4 · LDAC · LC3'],
      ['Codec range', '24 bit / 96 kHz'],
      ['Wired input', '3.5 mm + USB-C DAC'],
      ['Latency', '< 38 ms (low-latency mode)'],
    ],
  },
  {
    title: 'Power',
    rows: [
      ['Battery', '62 hr (ANC off) · 48 hr (ANC on)'],
      ['Quick charge', '10 min → 8 hr'],
      ['Charging', 'USB-C PD · Qi 15 W'],
      ['Weight', '284 g'],
    ],
  },
]

export default function Specs() {
  const [ref, inView] = useInView()
  return (
    <section id="specs" className="py-28 md:py-40 bg-cream">
      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-10">
        <div className={`fade-up ${inView ? 'visible' : ''} grid grid-cols-12 gap-6 mb-16`}>
          <div className="col-span-12 md:col-span-5">
            <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink/50 mb-4">
              04 · Technical
            </div>
            <h2 className="font-display font-light text-5xl md:text-6xl leading-[0.95] tracking-tightest">
              Every figure, measured. Nothing rounded.
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-14">
          {groups.map((g, i) => (
            <div
              key={g.title}
              className={`fade-up ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${100 * i}ms` }}
            >
              <div className="flex items-baseline justify-between border-b border-ink/15 pb-3 mb-4">
                <h3 className="font-display text-xl md:text-2xl">{g.title}</h3>
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-ink/40">
                  0{i + 1}
                </span>
              </div>
              <dl className="divide-y divide-ink/10">
                {g.rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-4 py-3 text-[14px]">
                    <dt className="col-span-5 text-ink/55">{k}</dt>
                    <dd className="col-span-7 text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
