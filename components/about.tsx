import Image from "next/image";
import portrait from "@/public/genta.webp";
import { Pixel } from "./pixels";
import { Skills } from "./skills";

export function About() {
  return (
    <section className="wrap about section" id="tentang">
      <div className="bio">
        <div className="identity">
          <div className="portrait"><Image src={portrait} alt="Genta Abdi Fathir" unoptimized /></div>
          <h2>Tentang saya<span>.</span></h2>
        </div>
        <p className="prose">Saya Genta, lulusan Pendidikan Teknik Informatika dan Komputer dari Universitas Negeri Jakarta. Saya suka menerjemahkan aturan kerja menjadi kode yang mudah dipahami.</p>
        <p className="prose">Saat magang di PUSTIKOM UNJ, saya ikut membangun SimRisk. Salah satu tantangannya adalah menentukan siapa yang boleh mengajukan dan menyetujui mitigasi di setiap unit kerja.</p>
        <a className="outlink" href="https://github.com/genta3131">Profil GitHub <Pixel name="arrow" size={16}/></a>
      </div>
      <Skills />
    </section>
  );
}
