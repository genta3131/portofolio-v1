import { About } from "@/components/about";
import { Activity } from "@/components/activity";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Works } from "@/components/works";
import { Journey } from "@/components/journey";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <About />
        <Works />
        <Journey />
        <Activity />
      </main>
      <SiteFooter />
    </>
  );
}
