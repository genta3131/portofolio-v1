import { Education } from "@/components/education";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Works } from "@/components/works";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <Works />
        <Experience />
        <Education />
        <Skills />
      </main>
      <SiteFooter />
    </>
  );
}
