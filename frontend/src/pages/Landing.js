import { useEffect, useState } from "react";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { Treatments } from "@/components/landing/Treatments";
import { DoctorBio } from "@/components/landing/DoctorBio";
import { Results } from "@/components/landing/Results";
import { FinalCTA, SiteFooter } from "@/components/landing/SiteFooter";
import { fetchPublicMedia, fileUrl } from "@/lib/adminApi";

export default function Landing() {
  const [heroVideo, setHeroVideo] = useState(null);
  const [results, setResults] = useState(null);

  useEffect(() => {
    fetchPublicMedia()
      .then((data) => {
        if (data.hero?.url) setHeroVideo(fileUrl(data.hero.url));
        if (data.results?.length) {
          setResults(
            data.results.map((r) => ({
              id: r.id,
              name: r.name || "",
              tags: r.tags || [],
              image: fileUrl(r.url),
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main data-testid="landing-page" className="min-h-screen bg-[#F9F7F2] antialiased">
      <Navbar />
      <Hero videoUrl={heroVideo} />
      <Treatments />
      <DoctorBio />
      <Results items={results} />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}
