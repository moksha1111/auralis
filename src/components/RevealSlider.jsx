import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Layered headphone reveal slider.
 *
 * Bottom layer: transparent headphones (always fully rendered).
 * Top layer:    original headphones, clipped via CSS clip-path so the
 *               left side of the image is visible from 0 → handle position
 *               and the right side reveals the transparent layer beneath.
 *
 * Drag the vertical handle horizontally to change the reveal position.
 */
export default function RevealSlider() {
  const [position, setPosition] = useState(50); // % of container width
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  // Compute % position from a clientX value relative to the container
  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onPointerDown = (e) => {
    e.preventDefault();
    draggingRef.current = true;
    setDragging(true);
    updateFromClientX(e.clientX ?? e.touches?.[0]?.clientX ?? 0);
  };

  // Global listeners so drag continues even when the cursor leaves the image
  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const clientX = e.clientX ?? e.touches?.[0]?.clientX;
      if (clientX == null) return;
      updateFromClientX(clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
      setDragging(false);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onUp);
    window.addEventListener("touchcancel", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
      window.removeEventListener("touchcancel", onUp);
    };
  }, [updateFromClientX]);

  // Keyboard support — arrow keys nudge the slider
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 2));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 2));
    } else if (e.key === "Home") {
      setPosition(0);
    } else if (e.key === "End") {
      setPosition(100);
    }
  };

  // Top image is clipped from the right by (100 - position)% so the visible
  // portion of the original sits between 0% and `position`%.
  const clip = `inset(0 ${100 - position}% 0 0)`;

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[920px] aspect-[11/6] mx-auto select-none ${
        dragging ? "no-select cursor-grabbing" : "cursor-grab"
      }`}
      onMouseDown={onPointerDown}
      onTouchStart={onPointerDown}
    >
      {/* Bottom layer: transparent headphones (always visible) */}
      <img
        src="/headphones-transparent.png"
        alt="Auralis A1 internal architecture"
        draggable="false"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
      />

      {/* Top layer: original headphones, clipped via clip-path */}
      <img
        src="/headphones-original.png"
        alt="Auralis A1 reference studio headphones"
        draggable="false"
        style={{ clipPath: clip, WebkitClipPath: clip }}
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
      />

      {/* Reveal labels */}
      <div className="pointer-events-none absolute top-6 left-6 font-mono text-[10px] tracking-[0.25em] uppercase text-ink/70">
        <span className="inline-block px-2 py-1 bg-ink text-bone rounded-sm">
          Exterior
        </span>
      </div>
      <div className="pointer-events-none absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] uppercase text-ink/70">
        <span className="inline-block px-2 py-1 bg-copper text-bone rounded-sm">
          Architecture
        </span>
      </div>

      {/* Vertical slider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-ink/80 pointer-events-none"
        style={{ left: `${position}%`, transform: "translateX(-0.5px)" }}
      >
        <div className="absolute inset-y-0 -left-px w-[3px] bg-gradient-to-b from-transparent via-ink/40 to-transparent" />
      </div>

      {/* Drag handle */}
      <button
        type="button"
        aria-label="Drag to reveal headphone architecture"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        role="slider"
        onKeyDown={onKeyDown}
        onMouseDown={onPointerDown}
        onTouchStart={onPointerDown}
        className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-ink text-bone shadow-[0_8px_30px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform ${
          dragging ? "scale-110 cursor-grabbing" : "cursor-grab hover:scale-105"
        } focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-bone`}
        style={{ left: `${position}%` }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 5L4 11L8 17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 5L18 11L14 17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
