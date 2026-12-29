"use client";

import Image from "next/image";
import { useRef } from "react";
import riskMap from "../public/simrisk.png";

const description = "Dua risiko dengan skor 12 dan satu risiko dengan skor 4 dalam matriks dampak dan kemungkinan";

export function RiskMap() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure>
      <button type="button" className="map-preview" aria-haspopup="dialog"
        aria-label="Perbesar peta risiko SimRisk" onClick={() => dialog.current?.showModal()}>
        <Image src={riskMap} alt={description} unoptimized />
      </button>
      <figcaption>Peta risiko SimRisk dengan data contoh. Pilih gambar untuk memperbesar.</figcaption>
      <dialog ref={dialog} className="map-viewer" aria-label="Peta risiko SimRisk"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <button type="button" onClick={() => dialog.current?.close()}>
          <span aria-hidden="true">×</span> Tutup
        </button>
        <Image src={riskMap} alt={description} unoptimized />
      </dialog>
    </figure>
  );
}
