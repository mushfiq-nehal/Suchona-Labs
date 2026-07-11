import { Navigation } from "@/components/shared/navigation";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/sections/hero";
import { TrustedTech } from "@/components/sections/trusted-tech";
import { Services } from "@/components/sections/services";
import { WhyChoose } from "@/components/sections/why-choose";
import { Process } from "@/components/sections/process";
import { Cta } from "@/components/sections/cta";

export default function Page() {
  return (
    <>
      <Navigation />
      <main className="relative isolate overflow-hidden bg-background">
        <Hero />
        <TrustedTech />
        <Services />
        <WhyChoose />
        <Process />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
