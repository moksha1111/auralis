const items = [
  'Reference Series 2026',
  '42 mm Beryllium Driver',
  'Hand-tuned in Kyoto',
  'Acoustic Glass · Grade-5 Titanium',
  '62-hour Continuous Playback',
  'Spatial Auralis Engine v2',
  'Lifetime Service',
]

export default function Marquee() {
  const sequence = [...items, ...items]
  return (
    <div className="relative bg-ink text-bone overflow-hidden border-y border-ink">
      <div className="marquee-track py-5">
        {sequence.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-8 px-8 font-mono text-[11px] tracking-[0.35em] uppercase text-bone/70 whitespace-nowrap"
          >
            {t}
            <span className="block w-1.5 h-1.5 rounded-full bg-copper" />
          </span>
        ))}
      </div>
    </div>
  )
}
