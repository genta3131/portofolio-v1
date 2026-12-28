import { siGithub } from "simple-icons";

// Jumlah commit per tanggal penulis, termasuk merge, dari seluruh branch
// axelsavero/simrisk untuk genta3131 dan genta-aja. Data historis, bukan feed langsung.
const counts = new Map([
  ["05-21", 2], ["05-23", 5], ["05-24", 4], ["05-27", 1], ["05-29", 1],
  ["06-07", 2], ["06-09", 1], ["06-10", 1], ["06-11", 2], ["06-12", 4],
  ["06-16", 1], ["06-18", 2], ["07-22", 1], ["08-05", 1], ["08-07", 2],
  ["08-12", 2], ["08-27", 1],
]);
const total = [...counts.values()].reduce((sum, n) => sum + n, 0);

// 18 pekan, Senin 28 April sampai Minggu 31 Agustus 2025.
const days = Array.from({ length: 18 * 7 }, (_, i) => {
  const date = new Date(Date.UTC(2025, 3, 28 + i)).toISOString().slice(0, 10);
  return { date, count: counts.get(date.slice(5)) ?? 0 };
});

export function Activity() {
  return (
    <aside className="panel activity">
      <a href="https://github.com/axelsavero/simrisk" className="label">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d={siGithub.path} />
        </svg>
        GitHub / SimRisk ↗
      </a>
      <p><strong>{total} commit</strong> · Mei–Agustus 2025</p>
      <div className="calendar" aria-hidden="true">
        {days.map(({ date, count }) => (
          <span key={date} title={`${date} · ${count} commit`}
            style={count ? { background: "var(--mint)", opacity: .32 + count * .136 } : undefined} />
        ))}
      </div>
      <small>Semua branch, termasuk 3 merge</small>
    </aside>
  );
}
