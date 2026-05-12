import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import BeforeAfter from "@/components/BeforeAfter";
import AutomationDemo from "@/components/AutomationDemo";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />

      <div id="services" className="w-full">
        <Reveal width="100%">
          <Services />
        </Reveal>
      </div>

      <Reveal width="100%">
        <Industries />
      </Reveal>

      <Reveal width="100%">
        <BeforeAfter />
      </Reveal>

      <Reveal width="100%">
        <AutomationDemo />
      </Reveal>

      <div id="process" className="w-full">
        <Reveal width="100%">
          <Process />
        </Reveal>
      </div>

      <Reveal width="100%">
        <Testimonials />
      </Reveal>

      <div id="faq" className="w-full">
        <Reveal width="100%">
          <FAQ />
        </Reveal>
      </div>

      <Footer />
    </main>
  );
}
