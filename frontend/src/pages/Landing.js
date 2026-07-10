import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { Treatments } from "@/components/landing/Treatments";
import { DoctorBio } from "@/components/landing/DoctorBio";
import { Results } from "@/components/landing/Results";
import { FinalCTA, SiteFooter } from "@/components/landing/SiteFooter";

export default function Landing() {
  return (
    <main data-testid="landing-page" className="min-h-screen bg-[#F9F7F2] antialiased">
      <Navbar />
      <Hero />
      <Treatments />
      <DoctorBio />
      <Results />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}
