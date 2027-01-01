"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { bundles, bundlePriceLabel, marketingPackages, monthlyLabel, usd } from "@/lib/data/plans";

/**
 * Every monthly marketing option. Websites and care plans stay out: they aren't
 * sold as a source of extra inquiries, which is what this calculator measures.
 */
const options = [...bundles, ...marketingPackages];

/**
 * ROI calculator.
 *
 * HONESTY NOTE: every assumption is a slider the visitor sets themselves.
 * We deliberately do not bake in a "typical conversion lift" multiplier,
 * because we have no evidenced figure for one and inventing one would make
 * this a fabricated performance claim rather than a planning tool. The output
 * is labelled as the visitor's own estimate, and the disclaimer says so.
 */

const currency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/**
 * Eases a number toward its target over ~420ms so the headline figure rolls
 * instead of snapping when a slider moves.
 *
 * Respects prefers-reduced-motion and cancels cleanly on unmount. Falls back to
 * the exact value immediately if rAF isn't available (or the tab is hidden, in
 * which case rAF never fires and the number must still be correct).
 */
function useAnimatedNumber(target: number) {
  const [display, setDisplay] = useState(target);
  const frame = useRef<number | null>(null);
  const from = useRef(target);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof requestAnimationFrame === "undefined" || document.hidden) {
      setDisplay(target);
      from.current = target;
      return;
    }

    const start = performance.now();
    const origin = from.current;
    const delta = target - origin;
    const duration = 420;
    // ease-out cubic — fast to start, settles gently
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setDisplay(origin + delta * ease(t));
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        from.current = target;
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      from.current = target;
    };
  }, [target]);

  return display;
}

export default function RoiCalculator() {
  const [jobValue, setJobValue] = useState(1200);
  const [extraLeads, setExtraLeads] = useState(6);
  const [closeRate, setCloseRate] = useState(35);
  const [planSlug, setPlanSlug] = useState("booked-google");

  const plan = options.find((p) => p.slug === planSlug) ?? options[0];

  const result = useMemo(() => {
    const wonPerMonth = extraLeads * (closeRate / 100);
    const monthly = wonPerMonth * jobValue;
    const annual = monthly * 12;
    // Added revenue for every $1 of management fee (ad spend not included).
    const multiple = monthly / plan.monthly;
    return { wonPerMonth, monthly, annual, multiple };
  }, [jobValue, extraLeads, closeRate, plan.monthly]);

  const animatedAnnual = useAnimatedNumber(result.annual);
  const animatedMonthly = useAnimatedNumber(result.monthly);

  // Fills the slider track up to the thumb (WebKit needs this as a variable).
  const pct = (value: number, min: number, max: number) =>
    ({ "--pct": `${((value - min) / (max - min)) * 100}%` }) as React.CSSProperties;

  return (
    <div className="calc reveal">
      <div>
        <div className="calc-field">
          <label htmlFor="roi-job">
            Average job value
            <span className="val">{currency(jobValue)}</span>
          </label>
          <input
            id="roi-job"
            type="range"
            min={150}
            max={20000}
            step={50}
            value={jobValue}
            style={pct(jobValue, 150, 20000)}
            onChange={(e) => setJobValue(Number(e.target.value))}
          />
          <p className="hint">What one new customer is typically worth to you.</p>
        </div>

        <div className="calc-field">
          <label htmlFor="roi-leads">
            Extra inquiries per month
            <span className="val">{extraLeads}</span>
          </label>
          <input
            id="roi-leads"
            type="range"
            min={1}
            max={40}
            step={1}
            value={extraLeads}
            style={pct(extraLeads, 1, 40)}
            onChange={(e) => setExtraLeads(Number(e.target.value))}
          />
          <p className="hint">
            Your estimate: how many more inquiries a month you&rsquo;d want from marketing. We
            don&rsquo;t assume a number for you.
          </p>
        </div>

        <div className="calc-field">
          <label htmlFor="roi-close">
            Inquiries you win
            <span className="val">{closeRate}%</span>
          </label>
          <input
            id="roi-close"
            type="range"
            min={5}
            max={100}
            step={5}
            value={closeRate}
            style={pct(closeRate, 5, 100)}
            onChange={(e) => setCloseRate(Number(e.target.value))}
          />
          <p className="hint">Of the people who contact you, how many become customers.</p>
        </div>

        <div className="calc-field" style={{ marginBottom: 0 }}>
          <label htmlFor="roi-plan">Compare against</label>
          <div className="fg" style={{ marginBottom: 0 }}>
            <select
              id="roi-plan"
              className="roi-select"
              value={planSlug}
              onChange={(e) => setPlanSlug(e.target.value)}
            >
              <optgroup label="Bundles">
                {bundles.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {`${b.name} · ${bundlePriceLabel(b)}`}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Individual plans">
                {marketingPackages.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {`${p.name} · ${monthlyLabel(p)}`}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>
      </div>

      <div className="calc-out">
        {/* aria-live carries the settled value, not every animation frame. */}
        <div className="big chrome-purple" aria-hidden="true">
          {currency(animatedAnnual)}
        </div>
        <span className="hp" aria-live="polite">
          {currency(result.annual)} added revenue per year
        </span>
        <div className="big-lbl">Added revenue per year, on your numbers</div>

        <ul className="calc-rows">
          <li>
            <span>New customers / month</span>
            <b>{result.wonPerMonth.toFixed(1)}</b>
          </li>
          <li>
            <span>Added revenue / month</span>
            <b>{currency(animatedMonthly)}</b>
          </li>
          <li>
            <span>{plan.name} fee / month{plan.plusAdSpend ? " (+ ad spend)" : ""}</span>
            <b>{usd(plan.monthly)}</b>
          </li>
          <li>
            <span>Revenue per $1 of fee</span>
            <b>{`$${result.multiple.toFixed(2)}`}</b>
          </li>
        </ul>

        <Link href={`/contact?plan=${plan.slug}`} className="tier-btn solid">
          Talk about {plan.name}
        </Link>

        <p className="calc-disclaimer" style={{ marginTop: 16 }}>
          This is a planning estimate built entirely from the numbers you entered, not a
          projection, forecast, or guarantee of results. We don&rsquo;t assume a conversion lift on
          your behalf, because no honest agency can know one in advance. Ad spend is paid to Google
          or Meta on top of the fee; we recommend a budget on the strategy call.
        </p>
      </div>
    </div>
  );
}
