import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/pixelify-sans";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gentaabdi-portofolio.vercel.app"),
  title: "Genta Abdi Fathir - Backend Developer",
  description:
    "Portofolio Genta Abdi Fathir, Backend Developer Laravel dan PHP di Jakarta. Lihat SimRisk, sistem manajemen risiko untuk Universitas Negeri Jakarta.",
  openGraph: {
    type: "profile",
    title: "Genta Abdi Fathir - Backend Developer",
    description:
      "Backend developer Laravel/PHP, kontributor SimRisk. Jakarta, Indonesia.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Genta Abdi Fathir - Backend Developer" }],
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Genta Abdi Fathir - Backend Developer",
    description:
      "Backend developer Laravel/PHP, kontributor SimRisk. Jakarta, Indonesia.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "Genta Abdi Fathir" }],
  keywords: ["Genta Abdi Fathir", "Backend Developer", "Laravel", "PHP", "SimRisk", "portfolio"],
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#0b0a1d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("portfolio-theme");
            if (theme === "light" || (theme === "system" && matchMedia("(prefers-color-scheme: light)").matches)) {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}
        ` }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#konten"
          className="skip"
        >
          Langsung ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
