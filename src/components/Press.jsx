import useInView from '../hooks/useInView.js'

const quotes = [
  {
    q: 'The most honest pair of headphones I have measured in twenty years of testing.',
    src: 'Stereophile',
    by: 'Reference Listening, May 2026',
  },
  {
    q: 'They disappear. Whatever the engineer heard in the control room, you hear too.',
    src: 'WIRED',
    by: 'Audio Review, 2026',
  },
  {
    q: 'A landmark for closed-back design — vanishingly low distortion across the audible band.',
    src: 'Audio Science Review',
    by: 'Lab Bench Report',
  },
]

export default function Press() {
  const [ref, inView] = useInView()
  return (
    <section id="press" className="py-28 md:py-40 bg-bone">
      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-10">
        <div className={`fade-up ${inView ? 'visible' : ''} mb-16 max-w-3xl`}>
          <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink/50 mb-4">
            05 · Press
          </div>
          <h2 className="font-display font-light text-5xl md:text-6xl leading-[0.95] tracking-tightest">
            What the critics heard.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((q, i) => (
            <figure
              key={q.src}
              className={`fade-up ${inView ? 'visible' : ''} relative p-8 border border-ink/10 rounded-xl bg-cream/40 hover:bg-cream transition-colors`}
              style={{ transitionDelay: `${120 * i}ms` }}
            >
              <span className="absolute -top-4 left-6 font-display text-5xl text-copper leading-none select-none">
                &ldquo;
              </span>
              <blockquote className="font-display text-xl leading-snug text-ink/90 mb-8">
                {q.q}
              </blockquote>
              <figcaption className="border-t border-ink/10 pt-4">
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-ink">
                  {q.src}
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink/50 mt-1">
                  {q.by}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
