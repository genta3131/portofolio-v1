import Image from "next/image";
import { MapPin } from "lucide-react";
import portrait from "../public/genta.webp";
import { Skills } from "./skills";

export function About() {
  return (
    <section className="wrap section about reveal" id="tentang">
      <div className="portrait">
        <Image src={portrait} alt="Genta Abdi Fathir" loading="eager" unoptimized />
        <span><MapPin size={16} />Jakarta, Indonesia</span>
      </div>
      <div>
        <p className="eyebrow">01 / Profil</p>
        <h2>Tentang saya<span>.</span></h2>
        <p className="prose">Saya Genta, lulusan Pendidikan Teknik Informatika dan Komputer di Universitas Negeri Jakarta. Saya suka mengurai alur kerja yang rumit menjadi aturan yang jelas di dalam kode.</p>
        <p className="prose">Saat mengajar Informatika, saya belajar menjelaskan logika program selangkah demi selangkah. Kebiasaan itu juga membantu saya saat membahas rancangan sistem bersama tim.</p>
        <Skills />
      </div>
    </section>
  );
}
