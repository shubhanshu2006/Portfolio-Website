"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  GitCommitHorizontal,
  Github,
  Flame,
  Trophy,
  RefreshCw,
} from "lucide-react";
import { buildCalendar } from "../lib/contributions.mjs";
import { projects } from "../lib/content";

const profile = "https://github.com/shubhanshu2006";
const metricIcons = {
  "Recorded contributions": GitCommitHorizontal,
  "Past 365 days": CalendarDays,
  "Current streak": Flame,
  "Longest recorded streak": Trophy,
};
const prettyDate = (date) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
const level = (n) =>
  n === null ? "missing" : n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4;
function MetricGraphic({ label, value, data }) {
  if (label === "Past 365 days") {
    const peak = Math.max(1, ...data.periods.filter((n) => n !== null));
    return (
      <svg
        className="metric-graphic"
        viewBox="0 0 72 22"
        role="img"
        aria-label="Contribution totals over the past year, grouped into twelve periods"
      >
        {data.periods.map((count, i) => {
          if (count === null) return null;
          const height = Math.max(2, (count / peak) * 20);
          return (
            <rect
              key={i}
              x={i * 6}
              y={22 - height}
              width="4"
              height={height}
              rx="1.5"
              fill="currentColor"
              opacity={count === 0 ? 0.25 : 1}
            />
          );
        })}
      </svg>
    );
  }
  const isTotal = label === "Recorded contributions";
  const metrics = Object.fromEntries(data.metrics);
  const numerator = isTotal ? metrics["Past 365 days"] : value;
  const denominator = isTotal ? value : metrics["Longest recorded streak"];
  if (numerator === null || !denominator) return null;
  const fraction = Math.min(1, numerator / denominator);
  const description = isTotal
    ? "Share of recorded contributions made in the past year"
    : "Streak length relative to the longest recorded streak";
  return (
    <svg
      className="metric-graphic"
      viewBox="0 0 72 22"
      role="img"
      aria-label={description + ", " + Math.round(fraction * 100) + "%"}
    >
      <title>{description}</title>
      {isTotal ? (
        <>
          <circle
            cx="60"
            cy="11"
            r="9"
            fill="none"
            stroke="currentColor"
            opacity=".22"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="11"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            pathLength="100"
            strokeDasharray={fraction * 100 + " 100"}
            transform="rotate(-90 60 11)"
          />
        </>
      ) : (
        <>
          <rect
            x="0"
            y="12"
            width="72"
            height="5"
            rx="2.5"
            fill="currentColor"
            opacity=".18"
          />
          <rect
            x="0"
            y="12"
            width={fraction * 72}
            height="5"
            rx="2.5"
            fill="currentColor"
          />
        </>
      )}
    </svg>
  );
}

function Calendar({ data }) {
  const [index, setIndex] = useState(data.days.length - 1);
  const [showTooltip, setShowTooltip] = useState(false);
  const selected = data.days[index];
  const regionRef = useRef(null);
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;
    const region = regionRef.current;
    const cell = region.querySelector('.heatmap [data-selected="true"]');
    const scroller = region.querySelector(".chart-scroll");
    function positionTooltip() {
      const bounds = region.getBoundingClientRect();
      const box = cell.getBoundingClientRect();
      const center = box.left + box.width / 2 - bounds.left;
      const left = Math.max(
        0,
        Math.min(
          center - tooltip.offsetWidth / 2,
          bounds.width - tooltip.offsetWidth,
        ),
      );
      tooltip.style.visibility =
        center < 0 || center > bounds.width ? "hidden" : "visible";
      tooltip.style.left = left + "px";
      tooltip.style.top = box.top - bounds.top - box.height / 4 - 6 + "px";
      tooltip.style.setProperty("--tip-x", center - left + "px");
    }
    positionTooltip();
    const observer = new ResizeObserver(positionTooltip);
    observer.observe(region);
    observer.observe(tooltip);
    scroller.addEventListener("scroll", positionTooltip, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", positionTooltip);
    };
  }, [showTooltip, selected]);
  function navigate(event) {
    if (event.key === "Escape") {
      setShowTooltip(false);
      return;
    }
    const steps = {
      ArrowLeft: -7,
      ArrowRight: 7,
      ArrowDown: 1,
      ArrowUp: -1,
      Home: -365,
      End: 365,
    };
    if (!(event.key in steps)) return;
    event.preventDefault();
    setShowTooltip(true);
    const next = Math.min(
      data.days.length - 1,
      Math.max(0, index + steps[event.key]),
    );
    event.currentTarget
      .querySelector(".heatmap")
      .children[next].scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "instant",
      });
    setIndex(next);
  }
  return (
    <>
      <dl className="activity-metrics">
        {data.metrics.map(([label, value]) => {
          const Icon = metricIcons[label];
          return (
            <div key={label}>
              <dt>
                <span className="metric-icon">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                {label}
              </dt>
              <dd>
                {value === null ? "\u2014" : value.toLocaleString()}
                {value !== null && label.includes("streak") && (
                  <small>{value === 1 ? "day" : "days"}</small>
                )}
                <MetricGraphic label={label} value={value} data={data} />
              </dd>
            </div>
          );
        })}
      </dl>
      <div className="activity-chart">
        <div className="chart-heading">
          <h4>
            <GitCommitHorizontal size={19} aria-hidden="true" />
            Daily contributions
          </h4>
          <span>
            <CalendarDays size={14} aria-hidden="true" />
            {prettyDate(data.days[0].date)} –{" "}
            {prettyDate(data.days.at(-1).date)}
          </span>
        </div>
        <div className="chart-hover-region" ref={regionRef}>
          {showTooltip && selected.count !== null && (
            <div
              className="contribution-tooltip"
              ref={tooltipRef}
              aria-hidden="true"
            >
              <strong>
                {selected.count}{" "}
                {selected.count === 1 ? "contribution" : "contributions"}
              </strong>
              <span>{prettyDate(selected.date)}</span>
            </div>
          )}
          <div
            className="chart-scroll"
            role="group"
            aria-label="Daily contributions. Use arrow keys to explore dates."
            tabIndex={0}
            onKeyDown={navigate}
            onBlur={() => setShowTooltip(false)}
          >
            <div className="chart-inner" style={{ "--weeks": data.columns }}>
              <div className="months">
                {data.months.map((m) => (
                  <span key={m.column} style={{ gridColumn: m.column }}>
                    {m.label}
                  </span>
                ))}
              </div>
              <div className="weekdays">
                {["Sun", "", "Tue", "", "Thu", "", "Sat"].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
              <div className="heatmap">
                {data.days.map((d, i) => (
                  <i
                    key={d.date}
                    data-level={level(d.count)}
                    data-selected={
                      showTooltip && index === i && d.count !== null
                    }
                    style={{ gridColumn: d.column, gridRow: d.row }}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "touch") return;
                      setIndex(i);
                      setShowTooltip(d.count !== null);
                    }}
                    onPointerLeave={() => setShowTooltip(false)}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="chart-foot">
          <span aria-live="polite">
            {prettyDate(selected.date)} ·{" "}
            {selected.count === null
              ? "No data"
              : selected.count +
                " contribution" +
                (selected.count === 1 ? "" : "s")}
          </span>
          <div className="legend">
            Less{" "}
            {[0, 1, 2, 3, 4].map((n) => (
              <i key={n} data-level={n} />
            ))}{" "}
            More
          </div>
        </div>
      </div>
    </>
  );
}

export default function Activity() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(
          "https://github-contributions-api.jogruber.de/v4/shubhanshu2006",
          {
            signal: AbortSignal.any([
              controller.signal,
              AbortSignal.timeout(10000),
            ]),
          },
        );
        if (!response.ok) throw new Error();
        const result = buildCalendar(await response.json());
        if (!controller.signal.aborted) setData(result);
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);
  return (
    <section id="github" className="wrap chapter">
      <div className="section-head">
        <h2>
          GitHub <em>activity.</em>
        </h2>
      </div>
      <div className="activity-card">
        <div className="activity-heading">
          <div className="github-mark">
            <Github size={24} />
          </div>
          <h3>Contribution history</h3>
          <a
            className="account"
            href={profile}
            target="_blank"
            rel="noreferrer"
          >
            @shubhanshu2006 <ArrowUpRight size={13} />
          </a>
        </div>
        {data ? (
          <Calendar data={data} />
        ) : (
          <div className="feed-status">
            <p role="status">
              {error
                ? "Contribution history is temporarily unavailable."
                : "Loading contribution history…"}
            </p>
            {error && (
              <button
                onClick={() => {
                  setError(false);
                  setAttempt((n) => n + 1);
                }}
              >
                <RefreshCw size={14} /> Retry
              </button>
            )}
          </div>
        )}
        <div className="repo-strip">
          <h4>Selected repositories</h4>
          {projects.slice(0, 3).map((p) => (
            <a href={p.repo} key={p.repo} target="_blank" rel="noreferrer">
              <span className="repo-thumb">
                <Image src={p.img} alt="" fill sizes="66px" />
              </span>
              <span className="repo-name">{p.title}</span>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
