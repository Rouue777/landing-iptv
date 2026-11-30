
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { EntertainmentSection } from "@/components/sections/entertainment-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="conteudo-principal">
        <Hero />
        <EntertainmentSection />
        <HowItWorksSection />
      </main>
    </>
  );
}
