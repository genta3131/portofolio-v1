import { ArrowUp } from "lucide-react";
import { CopyEmail } from "./copy-email";
import { Pixel } from "./pixels";

export const email = "gentaabdi31@gmail.com";

function Telephone() {
  return (
    <svg viewBox="0 0 208 105" aria-hidden="true" shapeRendering="crispEdges">
      <ellipse cx="110" cy="90" rx="89" ry="6" fill="#150e3260" />
      {/* Notebooks and succulent */}
      <path fill="#241939" d="M129 69h57v10h4v12h-61z" />
      <path fill="#e67f96" d="M131 71h53v2h-2v4h2v2h-53z"/>
      <path fill="#8f84e8" d="M137 81h51v2h-2v4h2v2h-51z"/>
      <path fill="#fff0ca" d="M137 73h45v4h-45zM143 83h43v4h-43z"/>
      <path fill="#266278" d="M154 49v-4h-5v-4h-4v-8h8v3h6V25h3v-5h4v3h3v13h4v-6h5v-3h6v10h-4v5h-5v4h-5v4z"/>
      <path fill="#65d3aa" d="M145 33h6v3h5v4h-6v-3h-5zM160 26h2v-6h4v9h-2v6h-4zM171 39v-4h3v-5h5v-3h5v4h-5v4h-3v4z"/>
      <path fill="#ffad75" d="M149 47h29v6h-3v12h-3v4h-17v-4h-3V53h-3z"/>
      <path fill="#b55575" d="M168 51h10v2h-3v12h-3v4h-17v-3h13zM152 53h16v3h-16z"/>
      <path fill="#ffdc9e" d="M149 47h16v3h-16z"/>
      {/* Coiled cable */}
      <path fill="none" stroke="#7c65b4" strokeWidth="2" d="M52 42H39v8H29v8H18v16h6v8h9v5h25" />
      {Array.from({length: 6}, (_,i) =>
        <path key={i} fill="none" stroke="#aa87ff" d="M0 0h3v5h-6v-3h10" transform={`translate(${28+5*i} 85)`}/>)}
      <path fill="#241939" d="M64 40h56v8h4v9h5v8h5v9h4v15h-4v3H49v-3h-4V74h4v-9h5v-8h5v-9h5Z"/>
      <path fill="#8064ca" d="M65 44h53v6h4v8h5v8h5v9h4v12H47V75h4v-9h5v-8h5v-8h4z"/>
      <path fill="#b294f0" d="M69 44h43v7h6v8h5v8h5v8h4v2H51v-3h4v-8h5v-7h5v-8h4z"/>
      <path fill="#604598" d="M49 82h85v5H49zM78 47h27v3h3v4H75v-4h3z"/>
      <path fill="#f4c7ed" d="M53 77h77v2H53zM79 49h25v3H79z"/>
      {Array.from({length:9},(_,i) =>
        <path key={i} d="M0 0h10v5H0z" fill={i===8 ? "#ff8986" : "#473171"}
          transform={`translate(${73+i%3*13} ${56+Math.floor(i/3)*7})`} />)}
      <g className="handset">
        <path fill="#211834" d="M44 26h4v-5h9v-4h69v4h9v5h5v18h-3v4h-26v-5h-4v-9H76v9h-4v5H46v-4h-3z"/>
        <path fill="#9574e8" d="M46 27h5v-4h8v-3h65v3h8v4h5v16h-3v2h-21v-4h-4V31H74v10h-4v4H49v-3h-3z"/>
        <path fill="#d6bdff" d="M46 28h5v-5h8v-3h65v3h8v4h4v8h-20v-4h-4v-4H71v4h-4v4H46z"/>
        <path fill="#ffedf8" d="M58 20h64v2H58zM51 23h6v2h-6zM46 28h3v6h-3z"/>
        <path fill="#7056ac" d="M49 40h21v4H49zM113 40h21v4h-21z"/>
      </g>
      <path className="ring" stroke="var(--gold)" fill="none" strokeWidth="2" d="M33 20h-7v-4h-6m17-2h-5V8h-4m16 2V4m95 6V4m6 10h5V8h4m-5 12h7v-4h6"/>
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer id="kontak">
      <div className="wrap">
        <div className="contact-body">
          <div>
            <h2>Mari berdiskusi<span>.</span></h2>
            <div className="email">
              <a href={`mailto:${email}`}>{email}</a>
              <CopyEmail email={email} />
            </div>
            <div className="socials">
              <a className="outlink" href="https://github.com/genta3131">GitHub <Pixel name="arrow" size={16}/></a>
              <a className="outlink" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV <Pixel name="download" size={16}/></a>
            </div>
          </div>
          <a className="phone" href={`mailto:${email}`} aria-label="Kirim email ke Genta" title="Kirim email"><Telephone /></a>
        </div>
        <div className="signature">
          <span>Genta Abdi Fathir</span>
          <a href="#beranda">Kembali ke atas <ArrowUp size={16}/></a>
        </div>
      </div>
    </footer>
  );
}
