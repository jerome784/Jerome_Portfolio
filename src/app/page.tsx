import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/sections/hero";
import { AboutSection } from "@/sections/about";
import { TechStackSection } from "@/sections/techstack";
import { CaseStudySection } from "@/sections/casestudy";
import { CertificationsSection } from "@/sections/certifications";
import { EducationSection } from "@/sections/education";
import { ContactSection } from "@/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <CaseStudySection />
      <CertificationsSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
