import styles from "./AdDashboard.module.css";

/*
 * Illustrative ad-platform dashboards for the marketing packages: a search
 * campaign view (Booked Google), a Local Services lead list (Booked LSA), a
 * Facebook & Instagram campaign view (Booked Meta), a Business Profile view
 * (Found), a content calendar (Seen) and a lead inbox (Lead Leak Fix).
 *
 * Honesty rules: coded sketches, not screenshots; no platform logos; every
 * one is labelled "Example data"; no spend, budget or cost figures (those are
 * never published); numbers are generic placeholders, not client results.
 */

type Kpi = { label: string; value: string };
type Row = { name: string; meta: string; status: string; tone?: "good" | "new" | "muted" };

type Dashboard = {
  title: string;
  tab: string;
  accent: string;
  badge?: string;
  kpis: Kpi[];
  chart: { kind: "line" | "bars"; points: number[]; caption: string };
  rows: Row[];
  rowsLabel: string;
  /** Replaces the default caption under the full-size version. */
  note?: string;
};

const dashboards: Record<string, Dashboard> = {
  "booked-google": {
    title: "Search campaigns",
    tab: "Overview · Last 30 days",
    accent: "#1a73e8",
    kpis: [
      { label: "Clicks", value: "1,284" },
      { label: "Impressions", value: "18.9K" },
      { label: "Calls", value: "61" },
      { label: "Conversions", value: "46" },
    ],
    chart: { kind: "line", points: [8, 11, 9, 14, 13, 17, 15, 19, 22, 20, 25, 27], caption: "Clicks per day" },
    rowsLabel: "Campaigns",
    rows: [
      { name: "Emergency service · Search", meta: "Calls + form", status: "Active", tone: "good" },
      { name: "Service area · Search", meta: "Calls + form", status: "Active", tone: "good" },
      { name: "Brand · Search", meta: "Calls", status: "Active", tone: "good" },
    ],
  },
  "booked-lsa": {
    title: "Local Services leads",
    tab: "Leads · This week",
    accent: "#188038",
    badge: "✓ Verified business",
    kpis: [
      { label: "Leads", value: "38" },
      { label: "Phone calls", value: "29" },
      { label: "Messages", value: "9" },
      { label: "Booked", value: "21" },
    ],
    chart: { kind: "bars", points: [4, 6, 5, 7, 6, 5, 5], caption: "Leads per day" },
    rowsLabel: "Recent leads",
    rows: [
      { name: "Phone call · Water heater", meta: "Today, 2:14 PM", status: "Booked", tone: "good" },
      { name: "Message · AC not cooling", meta: "Today, 11:40 AM", status: "New", tone: "new" },
      { name: "Phone call · Drain clog", meta: "Yesterday", status: "Booked", tone: "good" },
    ],
  },
  "booked-meta": {
    title: "Facebook & Instagram ads",
    tab: "Campaigns · Last 30 days",
    accent: "#0866ff",
    kpis: [
      { label: "Reach", value: "24.6K" },
      { label: "Link clicks", value: "812" },
      { label: "Leads", value: "33" },
      { label: "Frequency", value: "1.8" },
    ],
    chart: { kind: "bars", points: [3, 5, 4, 6, 8, 7, 9, 8, 10, 12], caption: "Leads per 3 days" },
    rowsLabel: "Ad sets",
    rows: [
      { name: "Before & after carousel", meta: "Lead form", status: "Active", tone: "good" },
      { name: "Seasonal offer · video", meta: "Lead form", status: "Active", tone: "good" },
      { name: "Retargeting · site visitors", meta: "Website", status: "Learning", tone: "muted" },
    ],
  },
  found: {
    title: "Business Profile performance",
    tab: "Last 30 days",
    accent: "#7a3ad1",
    kpis: [
      { label: "Profile views", value: "3,140" },
      { label: "Calls", value: "88" },
      { label: "Directions", value: "54" },
      { label: "Site visits", value: "196" },
    ],
    chart: { kind: "line", points: [6, 7, 7, 9, 8, 10, 11, 10, 12, 13, 14, 16], caption: "Profile views per day" },
    rowsLabel: "Top searches",
    rows: [
      { name: "plumber near me", meta: "Map pack", status: "Top 3", tone: "good" },
      { name: "water heater repair", meta: "Map pack", status: "Top 3", tone: "good" },
      { name: "emergency plumber", meta: "Map pack", status: "Climbing", tone: "new" },
    ],
  },
  seen: {
    title: "Content calendar",
    tab: "This month",
    accent: "#c2379a",
    kpis: [
      { label: "Videos", value: "8" },
      { label: "Edited photos", value: "20+" },
      { label: "On-location shoot", value: "1" },
      { label: "Accounts", value: "Yours" },
    ],
    chart: { kind: "bars", points: [5, 7, 6, 8], caption: "Posts per week" },
    rowsLabel: "Up next",
    rows: [
      { name: "Before & after · short video", meta: "Social", status: "Posted", tone: "good" },
      { name: "Finished job · photo set", meta: "Nextdoor", status: "Scheduled", tone: "new" },
      { name: "Meet the crew · short video", meta: "Social", status: "Editing", tone: "muted" },
    ],
    note: "Illustrative example. Your posts go out on accounts you own.",
  },
  "lead-leak-fix": {
    title: "Lead inbox",
    tab: "Today",
    accent: "#7a3ad1",
    kpis: [
      { label: "New leads", value: "14" },
      { label: "Replied instantly", value: "14" },
      { label: "Missed calls texted", value: "5" },
      { label: "Booked", value: "8" },
    ],
    chart: { kind: "bars", points: [1, 2, 1, 3, 2, 2, 3], caption: "Leads per hour" },
    rowsLabel: "Latest",
    rows: [
      { name: "Missed call · (407) •••-••21", meta: "Texted back automatically", status: "Booked", tone: "good" },
      { name: "Website form · Quote request", meta: "Instant reply sent", status: "Replied", tone: "new" },
      { name: "Facebook lead · Estimate", meta: "Follow-up scheduled", status: "Follow-up", tone: "muted" },
    ],
  },
};

export const hasDashboard = (slug: string) => slug in dashboards;

function Chart({ kind, points, accent }: { kind: "line" | "bars"; points: number[]; accent: string }) {
  const w = 300;
  const h = 84;
  const max = Math.max(...points) * 1.15;
  if (kind === "bars") {
    const slot = w / points.length;
    const bw = slot * 0.56;
    return (
      <svg viewBox={`0 0 ${w} ${h}`} className={styles.chart} preserveAspectRatio="none">
        {[0.33, 0.66].map((g) => (
          <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className={styles.grid} />
        ))}
        {points.map((p, i) => {
          const bh = (p / max) * (h - 6);
          return (
            <rect
              key={i}
              x={i * slot + (slot - bw) / 2}
              y={h - bh}
              width={bw}
              height={bh}
              rx="3"
              fill={accent}
              opacity={i === points.length - 1 ? 1 : 0.55}
            />
          );
        })}
      </svg>
    );
  }
  const step = w / (points.length - 1);
  const xy = points.map((p, i) => [i * step, h - (p / max) * (h - 8) - 2]);
  const line = xy.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `0,${h} ${line} ${w},${h}`;
  const [lx, ly] = xy[xy.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={styles.chart} preserveAspectRatio="none">
      {[0.33, 0.66].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className={styles.grid} />
      ))}
      <polygon points={area} fill={accent} opacity="0.12" />
      <polyline points={line} fill="none" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <circle cx={lx} cy={ly} r="4" fill={accent} />
    </svg>
  );
}

/**
 * `compact` is the small version for the homepage package cards: header,
 * two numbers and the chart. The full version adds all four numbers and a
 * list, for the package pages.
 */
export default function AdDashboard({
  slug,
  compact = false,
  className = "",
}: {
  slug: string;
  compact?: boolean;
  className?: string;
}) {
  const d = dashboards[slug];
  if (!d) return null;
  const kpis = compact ? d.kpis.slice(0, 2) : d.kpis;
  return (
    <figure
      className={`${styles.dash} ${compact ? styles.compact : ""} ${className}`}
      style={{ "--acc": d.accent } as React.CSSProperties}
      aria-label={`Example ${d.title.toLowerCase()} dashboard with illustrative numbers`}
    >
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <b>{d.title}</b>
        <em>Example data</em>
      </div>
      <div className={styles.body} aria-hidden="true">
        <div className={styles.head}>
          <span className={styles.tab}>{d.tab}</span>
          {d.badge && !compact ? <span className={styles.badge}>{d.badge}</span> : null}
        </div>
        <div className={styles.kpis}>
          {kpis.map((k, i) => (
            <div key={k.label} className={`${styles.kpi} ${i === 0 ? styles.kpiOn : ""}`}>
              <span>{k.label}</span>
              <b>{k.value}</b>
            </div>
          ))}
        </div>
        <div className={styles.chartWrap}>
          <Chart kind={d.chart.kind} points={d.chart.points} accent={d.accent} />
          {!compact ? <small>{d.chart.caption}</small> : null}
        </div>
        {!compact ? (
          <div className={styles.rows}>
            <span className={styles.rowsLabel}>{d.rowsLabel}</span>
            {d.rows.map((r) => (
              <div key={r.name} className={styles.row}>
                <div>
                  <b>{r.name}</b>
                  <span>{r.meta}</span>
                </div>
                <em className={styles[r.tone ?? "good"]}>{r.status}</em>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {!compact ? (
        <figcaption className={styles.caption}>
          {d.note ?? "Illustrative example. Your dashboard shows your own numbers, in accounts you own."}
        </figcaption>
      ) : null}
    </figure>
  );
}
