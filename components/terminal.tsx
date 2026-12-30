"use client";

import { useEffect, useRef, useState } from "react";
import "./terminal.css";

const commands = ["help", "profil", "proyek", "github", "cv", "kontak", "clear"];

function reply(command: string) {
  switch (command.toLowerCase()) {
    case "help":
      return "Pilih profil, proyek, github, cv atau kontak. Tekan ↑ untuk mengulang perintah dan ketik clear untuk membersihkan layar.";
    case "profil":
      return "Saya Genta Abdi Fathir, backend developer di Jakarta. Saya membangun aplikasi dengan Laravel, PHP, dan MySQL.";
    case "proyek":
      return (
        <>
          Saya ikut membangun SimRisk di PUSTIKOM UNJ, dari skema data hingga persetujuan mitigasi risiko.{" "}
          <a href="#karya" onClick={e => e.currentTarget.closest("dialog")?.close()}>Lihat proyek ↓</a>
        </>
      );
    case "github":
      return <a href="https://github.com/genta3131" target="_blank" rel="noopener noreferrer">github.com/genta3131 ↗</a>;
    case "cv":
      return <a href="/CV_GentaAbdiFathir.pdf" download>Unduh CV Genta (PDF) ↓</a>;
    case "kontak":
      return <a href="mailto:gentaabdi31@gmail.com">gentaabdi31@gmail.com ↗</a>;
    default:
      return "Perintah belum dikenal. Coba ketik help.";
  }
}

export function Terminal({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [history]);

  function run(value: string) {
    const command = value.trim();
    if (!command) return;
    setHistory(prev => command.toLowerCase() === "clear" ? [] : [...prev.slice(-29), command]);
    setDraft("");
    setCursor(0);
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button className="mascot" type="button" aria-label="Buka terminal Genta" aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          if (matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
        }}>
        {children}
      </button>
      <dialog ref={dialog} className="console" aria-label="Terminal Genta"
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className="console-bar">
          <b>genta@jakarta</b>
          <button type="button" onClick={close}><span aria-hidden="true">×</span> Tutup</button>
        </div>
        <div className="console-log" role="log" aria-label="Riwayat perintah" ref={log} tabIndex={0}>
          {history.length === 0 && <div>
            <b>Halo, kamu menemukan terminal saya!</b><br />
            Klik perintah di bawah atau ketik <b>help</b> lalu tekan Enter.
          </div>}
          {history.map((command, i) => (
            <div key={i}>
              <b>~ $ {command}</b><br />
              {reply(command)}
            </div>
          ))}
        </div>
        <form onSubmit={e => { e.preventDefault(); run(draft); }}>
          <label>
            <b aria-hidden="true">~ $</b>
            <input aria-label="Perintah terminal" placeholder="Ketik perintah" ref={input} value={draft}
              autoCorrect="off" autoCapitalize="off" autoComplete="off" spellCheck={false}
              maxLength={64} enterKeyHint="send"
              onChange={e => { setDraft(e.target.value); setCursor(0); }}
              onKeyDown={e => {
                if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                e.preventDefault();
                const next = Math.min(history.length, Math.max(0, cursor + (e.key === "ArrowUp" ? 1 : -1)));
                setCursor(next);
                setDraft(next ? history[history.length - next] : "");
              }} />
          </label>
          <button type="submit" aria-label="Jalankan perintah">↵</button>
        </form>
        <div className="console-keys">
          {commands.map(command => (
            <button type="button" key={command} onClick={() => run(command)}>{command}</button>
          ))}
        </div>
      </dialog>
    </>
  );
}
