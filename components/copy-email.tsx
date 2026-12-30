"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Tersalin");
    } catch {
      setStatus("Salin alamat secara manual");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2500);
  }

  return (
    <button type="button" aria-label="Salin alamat email" onClick={copy}>
      {status === "Tersalin" ? <Check size={18}/> : <Copy size={18}/>}
      <span role="status">{status}</span>
    </button>
  );
}
