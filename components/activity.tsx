"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { siGithub } from "simple-icons";
import type { ActivityData } from "@/app/api/activity/github";
import snapshot from "@/app/api/activity/snapshot.json";
import styles from "./activity.module.css";

const periods = { month: "30 hari", all: "Semua" };
type Period = keyof typeof periods;
type Feed = ActivityData & { archived: boolean };
const dateLabel = new Intl.DateTimeFormat("id-ID", {
  timeZone: "UTC", day: "numeric", month: "short", year: "numeric",
});
const stamp = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric",
  hour: "2-digit", minute: "2-digit",
});

function calendar(data: Feed, period: Period) {
  const end = Date.parse(period === "month" ? data.monthEnd : data.updatedAt.slice(0, 10));
  const available = 1 + (end - Date.parse(data.since)) / 86400000;
  const length = period === "month" ? Math.min(available, 30) : available;
  const days = Array.from({ length }, (_, index) => {
    const time = end - (length - 1 - index) * 86400000;
    const date = new Date(time).toISOString().slice(0, 10);
    const count = data.counts[date] ?? 0;
    return { date, count, label: `${dateLabel.format(time)} · ${count} kontribusi` };
  });
  let streak = 0;
  let longest = 0;
  let total = 0;
  for (const day of days) {
    total += day.count;
    streak = day.count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
  }
  return {
    days, longest, total,
    range: `${dateLabel.format(Date.parse(days[0].date))} – ${dateLabel.format(end)}`,
  };
}

// The roof shape follows the date. Only contributions turn on windows.
const Building = memo(function Building({ date, count }: { date: string; count: number }) {
  const index = Date.parse(date) / 86400000;
  const floors = count ? Math.min(10, 5 + Math.ceil(count / 2)) : 3 + (index * 3) % 5;
  const roof = 118 - floors * 8;
  let off = "";
  let on = "";
  for (let i = 0; i < floors * 3; i++) {
    // Stepping by 11 visits every position once for buildings of 3–10 floors.
    const position = (index + 11 * i) % (floors * 3);
    const x = 3 + position % 3 * 6;
    const y = 113 - Math.floor(position / 3) * 8;
    const window = `M${x} ${y}h4v4h-4Z`;
    if (i < count) on += window;
    else off += window;
  }

  return (
    <svg viewBox="0 0 24 128" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
      <g transform={`translate(0 ${roof})`}>
        <path fill="var(--wall)" d={`M1 0h21v${128 - roof}H1Z`} />
        <path fill="var(--side)" d={`M20 0h3v${128 - roof}h-3Z`} />
        <path fill="var(--wall)" d={["M4 0v-7h11v7", "M13 0v-5h7v5", "M8 0v-8h8v8", "M3 0v-4h6v4h3v-4h6v4"][index % 4]} />
        {index % 3 === 0 && <path fill="var(--wall)" d="M6 0v-18h1v8h3v2H7v8Z" />}
        <path fill="var(--rim)" d="M0 0h23v2H0Z" />
      </g>
      <path fill="var(--window)" d={off} />
      {on && <path className={styles.lights} d={on} />}
    </svg>
  );
});

export function Activity() {
  const [feed, setFeed] = useState<Feed>({ ...snapshot, archived: true });
  const [period, setPeriod] = useState<Period>("month");
  const [selected, setSelected] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const { days, longest, total, range } = useMemo(() => calendar(feed, period), [feed, period]);
  const month = period === "month";

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const res = await fetch("/api/activity", { signal: controller.signal });
        if (!res.ok) throw new Error();
        const data: Feed = await res.json();
        setFeed(old => data.updatedAt < old.updatedAt ? { ...old, archived: true } : data);
      } catch {
        if (!controller.signal.aborted) setFeed(old => ({ ...old, archived: true }));
      }
    }
    refresh();
    const timer = setInterval(refresh, 3600_000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (grid.current) grid.current.scrollLeft = grid.current.scrollWidth;
  }, [period, feed.updatedAt]);

  const offsets: Record<string, number> = month
    ? { ArrowLeft: -1, ArrowRight: 1 }
    : { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

  return (
    <section id="aktivitas" className={styles.section} aria-labelledby="github-title">
      <div className="wrap">
        <div className={styles.heading}>
          <h2 id="github-title">Aktivitas GitHub</h2>
          <a href="https://github.com/genta3131">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d={siGithub.path} />
            </svg>
            @genta3131 <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className={styles.caption}>
          {month
            ? "Satu gedung mewakili satu hari. Jendelanya menyala saat ada kontribusi."
            : "Satu kotak mewakili satu hari. Semakin terang warnanya, semakin banyak kontribusinya."}
          <span className={styles.hint}> Geser untuk melihat tanggal lain.</span>
        </p>

        <div className={styles.panel}>
          <div className={styles.toolbar}>
            <div role="group" aria-label="Periode kontribusi" className={styles.ranges}>
              {(Object.keys(periods) as Period[]).map(key => (
                <button key={key} type="button" aria-pressed={period === key}
                  onClick={() => { setSelected(null); setPeriod(key); }}>
                  {periods[key]}
                </button>
              ))}
            </div>
            <span className={styles.readout}>
              {selected === null ? range : days[selected]?.label}
            </span>
          </div>

          <div className={styles.sky}>
            <div className={month ? styles.city : styles.heatmap} ref={grid}
              role="group" aria-label={`Kontribusi harian ${range}. Gunakan tombol panah untuk pindah tanggal.`}
              onMouseLeave={() => setSelected(null)} onBlur={() => setSelected(null)}>
              {days.map((day, i) => (
                <button type="button" key={day.date} aria-label={day.label} title={day.label}
                  tabIndex={i === (selected ?? days.length - 1) ? 0 : -1}
                  data-count={Math.min(day.count, 4)}
                  data-selected={i === selected}
                  style={i === 0 && !month ? { gridRowStart: new Date(day.date).getUTCDay() + 1 } : undefined}
                  onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)}
                  onClick={() => setSelected(i)}
                  onKeyDown={event => {
                    const offset = offsets[event.key];
                    if (!offset) return;
                    event.preventDefault();
                    const next = grid.current?.children[i + offset] as HTMLButtonElement | undefined;
                    next?.focus();
                  }}>
                  {month && <>
                    <Building date={day.date} count={day.count} />
                    <span aria-hidden="true">{day.date.slice(-2)}</span>
                  </>}
                </button>
              ))}
            </div>
          </div>

          <dl className={styles.metrics} aria-live="polite">
            <div><dt>Kontribusi</dt><dd>{total}</dd></div>
            <div><dt>Commit</dt><dd>{feed.commits[period]}</dd></div>
            <div><dt>Streak terpanjang</dt><dd>{longest} hari</dd></div>
            <div><dt>Repo publik</dt><dd>{feed.repositories}</dd></div>
          </dl>
        </div>
        <div className={styles.note}>
          <span>{month ? "Hingga kontribusi terakhir" : "Sejak akun dibuat"}</span>
          <span>{feed.archived ? "Arsip" : "Diperbarui"} · {stamp.format(Date.parse(feed.updatedAt))} WIB</span>
        </div>
      </div>
    </section>
  );
}
