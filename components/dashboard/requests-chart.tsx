"use client";

import { useEffect, useRef, useState } from "react";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import type { RequestSeries, SeriesRange } from "@/lib/types";

const RANGES: { value: SeriesRange; label: string; caption: string }[] = [
  { value: "daily", label: "Daily", caption: "per day, last 14 days" },
  { value: "weekly", label: "Weekly", caption: "per week, last 12 weeks" },
  { value: "monthly", label: "Monthly", caption: "per month, last 12 months" },
];

const HEIGHT = 260;
const PAD = { top: 16, right: 8, bottom: 30, left: 36 };
const MAX_BAR = 24; // thin columns, the rest of the band stays empty

function shortLabel(start: string, range: SeriesRange) {
  const [year, month, day] = start.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return range === "monthly"
    ? date.toLocaleDateString("en-GB", { month: "short" })
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function longLabel(start: string, range: SeriesRange) {
  if (range === "daily") return formatDate(start);
  if (range === "weekly") return `Week of ${formatDate(start)}`;
  const [year, month] = start.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

/** A round step (1, 2, 5, 10, ...) that fits the biggest count into about four grid lines. */
function niceStep(max: number) {
  const raw = Math.max(1, max) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  const base = [1, 2, 5, 10].find((m) => m * power >= raw) ?? 10;
  return Math.max(1, base * power);
}

function Columns({ series, width }: { series: RequestSeries; width: number }) {
  const [active, setActive] = useState<number | null>(null);
  const { points, range } = series;
  const max = Math.max(0, ...points.map((p) => p.count));
  const step = niceStep(max);
  const top = Math.max(step * 4, step * Math.ceil(max / step));
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step);

  const innerW = width - PAD.left - PAD.right;
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const band = innerW / points.length;
  const barW = Math.min(MAX_BAR, band - 6);
  const y = (value: number) => PAD.top + innerH - (value / top) * innerH;
  const base = y(0);
  // show only as many x labels as fit side by side
  const every = Math.ceil(52 / band);

  const point = active === null ? null : points[active];
  const tipX = active === null ? 0 : PAD.left + band * active + band / 2;

  return (
    <div className="relative">
      <svg width={width} height={HEIGHT} role="img" aria-label={`Donation requests ${RANGES.find((r) => r.value === range)?.caption}`}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={PAD.left} x2={width - PAD.right} y1={y(tick)} y2={y(tick)} className="stroke-border" strokeWidth={1} />
            <text x={PAD.left - 8} y={y(tick) + 4} textAnchor="end" className="fill-muted-foreground text-[11px]">
              {tick}
            </text>
          </g>
        ))}

        {points.map((p, i) => {
          const x = PAD.left + band * i + (band - barW) / 2;
          const h = base - y(p.count);
          const r = Math.min(4, h);
          return (
            <g key={p.start}>
              {p.count > 0 && (
                <path
                  d={`M${x},${base} V${y(p.count) + r} a${r},${r} 0 0 1 ${r},${-r} H${x + barW - r} a${r},${r} 0 0 1 ${r},${r} V${base} Z`}
                  className="fill-primary transition-opacity"
                  opacity={active === null || active === i ? 1 : 0.55}
                />
              )}
              {i % every === 0 && (
                <text x={PAD.left + band * i + band / 2} y={HEIGHT - 8} textAnchor="middle" className="fill-muted-foreground text-[11px]">
                  {shortLabel(p.start, range)}
                </text>
              )}
              {/* the whole column band is the hit area, so empty days can be hovered too */}
              <rect
                x={PAD.left + band * i}
                y={PAD.top}
                width={band}
                height={innerH}
                fill="transparent"
                tabIndex={0}
                role="img"
                aria-label={`${longLabel(p.start, range)}: ${p.count} request${p.count === 1 ? "" : "s"}`}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="outline-none focus-visible:stroke-ring"
                strokeWidth={2}
              />
            </g>
          );
        })}
        <line x1={PAD.left} x2={width - PAD.right} y1={base} y2={base} className="stroke-border" strokeWidth={1} />
      </svg>

      {point && (
        <div
          role="status"
          className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border bg-card px-3 py-2 text-xs shadow-md"
          style={{ left: Math.min(Math.max(tipX, 70), width - 70), top: Math.max(0, y(point.count) - 58) }}
        >
          <p className="font-heading text-base leading-none font-semibold">{point.count}</p>
          <p className="mt-1 whitespace-nowrap text-muted-foreground">{longLabel(point.start, range)}</p>
        </div>
      )}
    </div>
  );
}

function DataTable({ series }: { series: RequestSeries }) {
  return (
    <div className="max-h-64 overflow-y-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 bg-muted text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            <th scope="col" className="px-3 py-2 font-semibold">Period</th>
            <th scope="col" className="px-3 py-2 text-right font-semibold">Requests</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {[...series.points].reverse().map((p) => (
            <tr key={p.start}>
              <td className="px-3 py-2">{longLabel(p.start, series.range)}</td>
              <td className="px-3 py-2 text-right font-semibold">{p.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Donation requests per day, week or month for the admin and volunteer home. */
export function RequestsChart() {
  const [range, setRange] = useState<SeriesRange>("daily");
  const [asTable, setAsTable] = useState(false);
  const [width, setWidth] = useState(640);
  const box = useRef<HTMLDivElement>(null);
  const [lastShown, setLastShown] = useState<RequestSeries | null>(null);
  const { data, error, loading } = useApi<RequestSeries>(`/api/stats/requests?range=${range}`);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.floor(entry.contentRect.width))));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // while a new range loads, keep drawing the old one (dimmed) so the card never jumps
  if (data && data !== lastShown) setLastShown(data);
  const shown = data ?? lastShown;
  const caption = RANGES.find((r) => r.value === range)?.caption;

  return (
    <section aria-labelledby="requests-chart-title" className="rounded-xl border bg-card p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="requests-chart-title" className="font-heading text-xl font-semibold">Donation requests</h2>
          <p className="text-sm text-muted-foreground">
            {caption}
            {shown ? ` · ${shown.total} in total` : ""}
          </p>
        </div>
        <div role="radiogroup" aria-label="Chart period" className="flex gap-1 rounded-lg bg-muted p-1">
          {RANGES.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={range === option.value}
              onClick={() => setRange(option.value)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none ${
                range === option.value ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={box} className={`transition-opacity ${loading ? "opacity-50" : ""}`}>
        {error && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
        {!error && !shown && <p className="py-16 text-center text-muted-foreground">Loading chart…</p>}
        {shown && (asTable ? <DataTable series={shown} /> : <Columns key={shown.range} series={shown} width={width} />)}
        {shown && shown.total === 0 && !asTable && (
          <p className="mt-2 text-center text-sm text-muted-foreground">No requests in this period yet.</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => setAsTable(!asTable)}
        className="mt-3 text-sm font-medium text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {asTable ? "View as chart" : "View as table"}
      </button>
    </section>
  );
}
