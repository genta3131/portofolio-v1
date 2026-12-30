import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";
import { About } from "@/components/about";
import { Works } from "@/components/works";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <Skills />
        <About />
        <Works />
        <div className="wrap chapter history" id="pengalaman">
          <p className="label">03 / Perjalanan</p>
          <Experience />
          <Education />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
