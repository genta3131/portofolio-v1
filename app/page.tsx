import { Activity } from "@/components/activity";
import { Motion } from "@/components/motion";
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
      <Motion />
      <SiteHeader />
      <main id="konten">
        <Hero />
        <Skills />
        <Works />
        <div className="wrap journey">
          <Experience />
          <div className="right-column">
            <Education />
            <Activity />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
