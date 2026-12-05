/**
 * Whether a stat value should count up when it scrolls into view.
 * Yes: "100%", "5 days", "24 hr", "$750". No: "$0" (nothing to count) or
 * "50/50" (a ratio, not a quantity). Server-safe: no GSAP import.
 */
export const countable = (value: string) => /^\$?[1-9]\d*(\s|%|$)/.test(value);
