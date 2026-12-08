"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A sideways-scrolling row of cards, the same on desktop and phone: swipe or
 * scroll horizontally, cards snap into place, arrow buttons step one card.
 * Used for the marketing packages on the homepage and /pricing.
 */
export default function CardScroller({
  children,
  label,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const amount = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <div className={`card-scroller ${className}`}>
      <div className="card-scroller-track" ref={track} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="card-scroller-nav">
        <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label="Previous package">
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label="Next package">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
