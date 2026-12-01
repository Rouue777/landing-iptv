
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { EntertainmentSection } from "@/components/sections/entertainment-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { ProductExperienceSection } from "@/components/sections/product-experience-section";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="conteudo-principal">
        <Hero />
        <EntertainmentSection />
        <HowItWorksSection />
        <ProductExperienceSection />
      </main>
    </>
  );
}
