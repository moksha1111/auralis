import useInView from '../hooks/useInView.js'

export default function Acoustics() {
  const [ref, inView] = useInView()

  return (
    <section id="acoustics" className="relative py-28 md:py-40 bg-ink text-bone overflow-hidden">
      {/* Subtle copper aura */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-20 top-20 w-[420px] h-[420px] rounded-full bg-copper/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 w-[520px] h-[520px] rounded-full bg-ember/10 blur-[140px]" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className={`fade-up ${inView ? 'visible' : ''} mb-16 md:mb-24 max-w-4xl`}>
          <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-copper mb-4">
            03 · Acoustics
          </div>
          <h2 className="font-display font-light text-5xl md:text-7xl leading-[0.95] tracking-tightest">
            Every recording, returned to you whole.
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          <p className={`fade-up ${inView ? 'visible' : ''} md:col-span-5 text-lg text-bone/70 leading-relaxed`}>
            We measured 40 reference headphones, then built one that beat them. The A1 reproduces a flat 6&nbsp;Hz–48&nbsp;kHz response with sub-0.05% THD at 1&nbsp;kHz — close enough to the source material that mastering engineers stopped second-guessing the room.
          </p>

          {/* Frequency response visual */}
          <div className={`fade-up ${inView ? 'visible' : ''} md:col-span-7`}>
            <div className="rounded-2xl border border-bone/15 bg-bone/[0.02] p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-bone/50">
                  Frequency Response · 1 m on-axis
                </div>
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-copper">
                  ±0.3 dB
                </div>
              </div>
              <svg viewBox="0 0 600 180" className="w-full h-auto" aria-hidden="true">
                {/* Grid */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`h${i}`}
                    x1="0"
                    x2="600"
                    y1={36 + i * 27}
                    y2={36 + i * 27}
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                ))}
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <line
                    key={`v${i}`}
                    x1={i * 100}
                    x2={i * 100}
                    y1="20"
                    y2="160"
                    stroke="currentColor"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                  />
                ))}
                {/* Reference flat line */}
                <line x1="0" x2="600" y1="90" y2="90" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 5" />
                {/* The A1 curve - intentionally near-flat */}
                <path
                  d="M0 92 C 60 90, 110 88, 170 89 S 270 92, 320 90 S 420 87, 470 89 S 560 95, 600 92"
                  fill="none"
                  stroke="#E89556"
                  strokeWidth="2"
                />
                {/* Label dots */}
                <circle cx="0" cy="92" r="3" fill="#E89556" />
                <circle cx="600" cy="92" r="3" fill="#E89556" />
              </svg>
              <div className="mt-4 grid grid-cols-4 font-mono text-[10px] tracking-[0.2em] uppercase text-bone/40">
                <span>20 Hz</span>
                <span className="text-center">200 Hz</span>
                <span className="text-center">2 kHz</span>
                <span className="text-right">20 kHz</span>
              </div>
            </div>

            {/* Stat row */}
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { v: '0.04%', l: 'THD @ 1 kHz' },
                { v: '108 dB', l: 'Sensitivity' },
                { v: '32 Ω', l: 'Impedance' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl md:text-4xl text-bone mb-1">
                    {s.v}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone/50">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
