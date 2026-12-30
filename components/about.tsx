import Image from "next/image";
import { MapPin } from "lucide-react";
import portrait from "../public/genta.webp";
import { Activity } from "./activity";

export function About() {
  return (
    <section className="wrap chapter about" id="tentang">
      <div className="photo reveal">
        <Image src={portrait} alt="Genta Abdi Fathir" loading="eager" unoptimized />
        <span><MapPin size={18} />Jakarta, Indonesia</span>
      </div>
      <div className="bio reveal">
        <p className="label">01 / Profil</p>
        <h2>Tentang saya<span>.</span></h2>
        <p>Saya Genta, lulusan Pendidikan Teknik Informatika dan Komputer di Universitas Negeri Jakarta. Bagian favorit saya saat membangun aplikasi adalah menerjemahkan alur kerja menjadi relasi data dan aturan akses.</p>
        <p>Sewaktu magang di PUSTIKOM UNJ, saya mengerjakan backend SimRisk bersama tim. Saya juga pernah mengajar Informatika di SMA Negeri 53 Jakarta.</p>
        <div className="availability">Terbuka untuk kerja</div>
      </div>
      <div className="stack reveal">
        <h3>Yang saya gunakan</h3>
        <dl>
          <div><dt>Backend</dt><dd>PHP 8.2, Laravel 12, MySQL, Eloquent ORM</dd></div>
          <div><dt>Frontend</dt><dd>React, Inertia.js, TypeScript, Tailwind CSS</dd></div>
          <div><dt>Alat kerja</dt><dd>Git, Vite, Figma</dd></div>
        </dl>
      </div>
      <Activity />
    </section>
  );
}
