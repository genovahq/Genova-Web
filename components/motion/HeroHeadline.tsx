"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK, ifFrozen } from "@/lib/gsap";

/**
 * Homepage hero headline: the plain words rise in one by one from behind a
 * mask on load, then the gradient phrase fades in as one piece. The gradient
 * phrase isn't split, because splitting a background-clip:text span restarts
 * the gradient on every word.
 *
 * Hidden before hydration by the [data-anim] rule in globals.css (with a CSS
 * failsafe), so there's no flash of the static headline before the reveal.
 */
export default function HeroHeadline({
  lead,
  accent,
  className,
  accentClassName,
}: {
  lead: string;
  accent: string;
  className?: string;
  accentClassName?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const h1 = ref.current;
      if (!h1) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const plain = h1.querySelector<HTMLElement>("[data-split]");
        const accentEl = h1.querySelector<HTMLElement>("[data-accent]");
        if (!plain || !accentEl) return;
        // In the Sanity preview the text carries invisible edit markers
        // (zero-width characters); splitting would cut them apart, so the
        // headline just shows without the word-by-word rise there.
        if (/[\u200B-\u200D\uFEFF]/.test(plain.textContent ?? "")) {
          h1.classList.add("anim-ready");
          return;
        }

        // Stays hidden through the accent tween's start; the CSS hide rule
        // stops applying once .anim-ready is on.
        gsap.set(accentEl, { opacity: 0 });
        h1.classList.add("anim-ready");

        const split = SplitText.create(plain, {
          type: "words",
          mask: "words",
          tag: "span",
          // Re-splits when the web font swaps in or the width changes, and
          // keeps the tween's progress in sync.
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 110,
              duration: 0.75,
              ease: "power4.out",
              stagger: 0.07,
            }),
        });

        const accentTween = gsap.to(accentEl, {
          opacity: 1,
          duration: 0.9,
          delay: 0.4,
          ease: "power2.out",
        });

        const cancelFailsafe = ifFrozen(() => {
          split.revert();
          accentTween.progress(1);
        });
        return () => cancelFailsafe();
      });
    },
    { scope: ref }
  );

  return (
    <h1 ref={ref} className={className} data-anim="hero">
      <span data-split>{lead}</span>{" "}
      <span data-accent className={accentClassName}>
        {accent}
      </span>
    </h1>
  );
}
