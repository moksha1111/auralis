import RevealSlider from "./RevealSlider.jsx";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-28 pb-24 overflow-hidden">
      {/* Backdrop glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div className="flex items-center justify-between mb-10 md:mb-14 animate-fade-in">
          <div className="flex items-center gap-3">
            <span className="block w-2 h-2 rounded-full bg-copper animate-pulse-soft" />
            <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink/70">
              New · Reference Series
            </span>
          </div>
          <div className="hidden md:block font-mono text-[11px] tracking-[0.3em] uppercase text-ink/50">
            Edition · 0001 / 2026
          </div>
        </div>

        {/* Headline */}
        <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16">
          <h1 className="col-span-12 md:col-span-9 font-display font-light text-[12vw] md:text-[8.5vw] lg:text-[7.5rem] leading-[0.92] tracking-tightest animate-slide-up">
            Sound,{" "}
            <em className="italic font-normal text-copper">undressed.</em>
          </h1>
          <p className="col-span-12 md:col-span-3 md:col-start-10 self-end text-sm md:text-[15px] text-ink/70 leading-relaxed animate-slide-up">
            The AURALIS A1 is built around a 42&nbsp;mm beryllium driver, a
            vapor-deposited titanium frame, and a hand-tuned acoustic chamber.
            <br />
            <br />
            Drag the line below to see what's inside.
          </p>
        </div>

        {/* Reveal slider */}
        <div className="relative">
          <RevealSlider />
        </div>

        {/* Caption row */}
        <div className="mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 font-mono text-[11px] tracking-[0.2em] uppercase text-ink/60">
          <div>
            <div className="text-ink/40 mb-2">Driver</div>
            <div className="text-ink">42 mm Beryllium</div>
          </div>
          <div>
            <div className="text-ink/40 mb-2">Frame</div>
            <div className="text-ink">Grade-5 Titanium</div>
          </div>
          <div>
            <div className="text-ink/40 mb-2">Battery</div>
            <div className="text-ink">62 hr · USB-C</div>
          </div>
          <div>
            <div className="text-ink/40 mb-2">Weight</div>
            <div className="text-ink">284 g</div>
          </div>
        </div>
      </div>
    </section>
  );
}
