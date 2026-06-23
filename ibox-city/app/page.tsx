import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Pitch } from "@/components/sections/pitch";
import { Product } from "@/components/sections/product";
import { Manifesto } from "@/components/sections/manifesto";
import { Einsatz } from "@/components/sections/einsatz";
import { VideoSection } from "@/components/sections/video";
import { Modelle } from "@/components/sections/modelle";
import { Vorteile } from "@/components/sections/vorteile";
import { Cashflow } from "@/components/sections/cashflow";
import { Portfolio } from "@/components/sections/portfolio";
import { Motto } from "@/components/sections/motto";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Pitch />
        <Product />
        <Manifesto />
        <Einsatz />
        <VideoSection />
        <Modelle />
        <Vorteile />
        <Cashflow />
        <Portfolio />
        <Motto />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
