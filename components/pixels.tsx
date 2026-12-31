// Each icon is drawn on a 24-by-24 grid with stepped edges.
const shapes = {
  folder: "M2 4h8v2h2v2h10v12H2zM4 6v5h16v-1H10V8H8V6zm0 7v5h16v-5z",
  download: "M11 2h2v10h2v-2h2V8h2v4h-2v2h-2v2h-2v2h-2v-2H9v-2H7v-2H5V8h2v2h2v2h2zM3 16h2v4h14v-4h2v6H3z",
  arrow: "M6 4h14v14h-2V8h-2v2h-2v2h-2v2h-2v2H8v2H6v2H4v-4h2v-2h2v-2h2v-2h2V8h2V6H6z",
  pin: "M8 2h8v2h3v3h2v7h-3v3h-2v2h-2v3h-4v-3H8v-2H6v-3H3V7h2V4h3zm1 3v1H7v2H6v5h2v2h2v2h1v2h2v-2h1v-2h2v-2h2V8h-1V6h-2V5zm1 3h4v4h-4z",
  sun: "M11 0h2v4h-2zM3 3h3v3H3zm15 0h3v3h-3zM0 11h4v2H0zm20 0h4v2h-4zM11 20h2v4h-2zM3 18h3v3H3zm15 0h3v3h-3zM9 6h6v2h2v2h1v4h-1v2h-2v2H9v-2H7v-2H6v-4h1V8h2z",
  moon: "M10 2h4v2h-2v3h-2v6h2v2h2v1h5v-2h3v4h-2v2h-3v2H7v-2H5v-2H3v-3H2V9h2V6h2V4h4zM18 2h2v2h2v2h-2v2h-2V6h-2V4h2z",
  down: "M4 4h4v2h2v2h4V6h2V4h4v3h-2v2h-2v2h-2v2h-4v-2H8V9H6V7H4zm0 9h4v2h2v2h4v-2h2v-2h4v3h-2v2h-2v2h-2v2h-4v-2H8v-2H6v-2H4z",
  spark: "M11 0h2v6h2v3h3v2h6v2h-6v2h-3v3h-2v6h-2v-6H9v-3H6v-2H0v-2h6V9h3V6h2z",
  pause: "M5 4h5v16H5zm9 0h5v16h-5z",
  play: "M6 3h3v2h3v2h3v2h3v2h3v2h-3v2h-3v2h-3v2H9v2H6z",
};

export function Pixel({ name, size = 22 }: { name: keyof typeof shapes; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={shapes[name]} fillRule="evenodd" />
    </svg>
  );
}
