export const email = "gentaabdi31@gmail.com";

export function SiteFooter() {
  return (
    <footer id="kontak" className="block-space">
      <div className="wrap">
        <div>
          <p className="label">05 / Kontak</p>
          <h2>Mari berdiskusi.</h2>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div className="actions">
          <a className="button" href={`mailto:${email}`}>Kirim email ↗</a>
          <a href="https://github.com/genta3131">GitHub ↗</a>
        </div>
      </div>
      <div className="wrap signature">
        <span className="logo">genta<span>.</span></span>
        <a href="#beranda">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
