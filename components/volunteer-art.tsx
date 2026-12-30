import {
  ArrowUpRight, BatteryFull, Bell, Bookmark, CalendarDays, MapPin,
  Search, Signal, SlidersHorizontal, Sprout, Waves, Wifi,
} from "lucide-react";
import s from "./volunteer-art.module.css";

function Forest() {
  return (
    <svg viewBox="0 0 320 170" className={s.scene}>
      <rect width="320" height="170" fill="#97dfd1" />
      <circle cx="185" cy="68" r="44" fill="#fff5bc" />
      <path fill="#f2ffdc" d="M10 42h100c-3-7-13-9-19-8-6-26-48-26-54 1-14-4-23 1-27 7m194 0h120V30h-28c-15-22-50-17-54 3-13-4-31-2-38 9" />
      <path fill="#4fafa5" d="M0 96 84 62l20 10 44-27 50 30 68-25 54 33v93H0" />
      <path fill="#287d78" d="M0 52q43 4 81 35t112 24L320 76v95H0" />
      <path fill="#7ccd82" d="M0 105C201 147 172 72 320 73v101H0" />
      <path fill="#338f6e" d="M110 170q84-47 210-55v55" />
      <path fill="#fff6b6" d="M175 107q-38 7 14 15t2 50h-30q81-32 21-46t-7-19" />
      {[8, 28, 68, 49, 84, 107, 260, 280, 309].map((x, i) => (
        <path key={x} fill="#0e4e47" transform={`translate(${x} 171) scale(${[1.1, 1.4, 1, 1.2, 0.7, 0.55, 0.4, 0.8, 1.15][i]})`}
          d="M0-96-14-55h6l-12 26h8L-26 0h52L12-29h8L8-55h6Z" />
      ))}
    </svg>
  );
}

function Coast() {
  return (
    <svg id="volunteer-coast" viewBox="0 0 320 320" className={s.scene}>
      <defs>
        <linearGradient id="volunteer-sunset" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#524ca3" />
          <stop offset=".5" stopColor="#ed8195" />
          <stop offset="1" stopColor="#ffca82" />
        </linearGradient>
      </defs>
      <rect width="320" height="222" fill="url(#volunteer-sunset)" />
      <circle cx="113" cy="190" r="43" fill="#fff4c2" />
      <path fill="#ffcead" d="M0 176h102q-13-14-40-11-22-29-62-17zm174-13h146v-37c-23-6-53 1-62 22-21-9-36-4-44 8q-23-3-40 7" />
      <path fill="none" stroke="#542659" strokeWidth="2.5" strokeLinecap="round"
        d="M144 137q9-2 14 5 3-9 12-9m-36-14q5 0 9 4 3-5 9-6m27 38q7 0 10 5 2-7 10-7" />
      <path fill="#b2607c" d="m0 190 24 10 35 4 61 25H0" />
      <path fill="#6164bd" d="M0 218h320v102H0z" />
      <path fill="#f8a28c" d="M67 218h85l-62 7 67 1-40 5 14 3-70 5 60-10-45-1 30-7z" />
      <path fill="#383574" d="M320 166c-44 7-41 29-93 33l-42 20h135" />
      <path fill="#fff0d7" d="m223 203 6-49h17l5 48z" />
      <path fill="#e85d42" d="M226 178h23v11h-24zm-4-27 16-12 15 12-5 6h-21z" />
      <path fill="#342859" d="M226 153h23v12h-23zm-4 12h31v4h-31z" />
      <path fill="#ffdda0" d="M232 156h11v7h-11z" />
      <path fill="#404397" d="M-4 254q109-15 204-10t120-10v86H0" />
      <path fill="#ffbe8c" d="M320 226C295 267 105 233 62 301l258 24" />
      <path fill="#ffe4bf" d="M320 226C295 267 105 233 62 301q20-43 147-53t111-22" />
      <path fill="#232051" d="M0 204q22 3 30 17l41 12-51 3 29 19 63 14-51 2 67 49H0" />
    </svg>
  );
}

export function VolunteerArt() {
  return (
    <div className={s.art} aria-hidden="true">
      <div className={s.browse}>
        <div className={s.screen}>
          <div className={s.status}>9:41 <span /><Signal /><Wifi /><BatteryFull /></div>
          <div className={s.content}>
            <div className={s.head}>Temukan aksi<br />kebaikan.<Bell /></div>
            <div className={s.search}><Search />Cari kegiatan<SlidersHorizontal /></div>
            <div className={s.tabs}><span>Semua</span>Lingkungan&emsp;Pendidikan</div>
            <div className={s.card}>
              <Forest />
              <div className={s.category}><Sprout />Lingkungan</div>
              <div className={s.title}>Menanam untuk Bumi</div>
              <div className={s.row}><MapPin />Sentul, Bogor</div>
            </div>
            <div className={s.more}>
              <svg viewBox="0 104 320 172" className={s.scene}><use href="#volunteer-coast" width="320" height="320" /></svg>
            </div>
          </div>
        </div>
      </div>
      <div className={s.detail}>
        <div className={s.screen}>
          <Coast />
          <div className={s.content}>
            <div className={s.category}><Waves />Lingkungan</div>
            <div className={s.title}>Bersih Pantai Ancol</div>
            <div className={s.row}><CalendarDays />Sabtu, 14 Juni 2025</div>
            <div className={s.row}><MapPin />Ancol, Jakarta Utara</div>
            <div className={s.join}>Daftar relawan <ArrowUpRight /></div>
            <Bookmark className={s.save} />
          </div>
        </div>
      </div>
    </div>
  );
}
