"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { siGithub } from "simple-icons";
import type { ActivityData } from "@/app/api/activity/github";
import snapshot from "@/app/api/activity/snapshot.json";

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
    return { time, count, label: `${dateLabel.format(time)} · ${count} kontribusi` };
  });
  let streak = 0;
  let longest = 0;
  let total = 0;
  for (const day of days) {
    total += day.count;
    streak = day.count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
  }
  return { days, longest, total };
}

export function Activity() {
  const [feed, setFeed] = useState<Feed>({ ...snapshot, archived: true });
  const [period, setPeriod] = useState<Period>("month");
  const [selected, setSelected] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const { days, longest, total } = useMemo(() => calendar(feed, period), [feed, period]);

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

  const range = dateLabel.format(days[0].time) + " – " + dateLabel.format(days.at(-1)!.time);
  const focusDay = selected === null ? undefined : days[selected];

  return (
    <aside className="panel activity" aria-label="Aktivitas GitHub">
      <a href="https://github.com/genta3131" className="label">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d={siGithub.path} />
        </svg>
        GitHub / @genta3131 ↗
      </a>
      <div className="ranges" role="group" aria-label="Periode kontribusi">
        {(Object.keys(periods) as Period[]).map(key => (
          <button key={key} type="button" aria-pressed={period === key}
            onClick={() => { setSelected(null); setPeriod(key); }}>
            {periods[key]}
          </button>
        ))}
      </div>
      <p aria-live="polite"><strong>{total} kontribusi</strong>
        {period === "month" && total > 0 && <small>Hingga kontribusi terakhir</small>}
      </p>
      <div className="calendar" data-period={period} ref={grid}
        role="group" aria-label={`Kontribusi harian ${range}. Gunakan tombol panah untuk pindah tanggal.`}
        onMouseLeave={() => setSelected(null)} onBlur={() => setSelected(null)}>
        {days.map((day, i) => (
          <button type="button" key={day.time} aria-label={day.label} title={day.label}
            tabIndex={i === (selected ?? days.length - 1) ? 0 : -1}
            data-count={Math.min(day.count, 4)}
            data-selected={i === selected}
            style={i === 0 && period !== "month" ? { gridRowStart: new Date(day.time).getUTCDay() + 1 } : undefined}
            onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)}
            onClick={() => setSelected(i)}
            onKeyDown={e => {
              const step = period === "month" ? 15 : 7;
              const offsets: Record<string, number> = period === "month"
                ? { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -step, ArrowDown: step }
                : { ArrowLeft: -step, ArrowRight: step, ArrowUp: -1, ArrowDown: 1 };
              if (!(e.key in offsets)) return;
              e.preventDefault();
              const next = grid.current?.children[i + offsets[e.key]] as HTMLButtonElement | undefined;
              next?.focus();
            }} />
        ))}
      </div>
      <small className="day-label">{focusDay ? focusDay.label : range}</small>
      <div className="metrics">
        <span><b>{feed.commits[period]}</b>Commit</span>
        <span><b>{longest} hari</b>Streak terpanjang</span>
        <span><b>{feed.repositories}</b>Repo publik</span>
      </div>
      <small>{feed.archived ? "Arsip" : "Diperbarui"} · {stamp.format(Date.parse(feed.updatedAt))} WIB</small>
    </aside>
  );
}
