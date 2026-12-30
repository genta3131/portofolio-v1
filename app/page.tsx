import { Activity } from "@/components/activity";
import { Motion } from "@/components/motion";
import { Education } from "@/components/education";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Works } from "@/components/works";
import { Experience } from "@/components/experience";
import { About } from "@/components/about";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <Motion />
      <SiteHeader />
      <main id="konten">
        <Hero />
        <About />
        <Works />
        <div className="wrap section journey" id="pengalaman">
          <p className="eyebrow">03 / Perjalanan</p>
          <div className="history">
            <div className="reveal"><Experience /></div>
            <div className="reveal">
              <Education />
              <Activity />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
