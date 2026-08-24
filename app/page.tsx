import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { ImpactDashboard } from "@/components/sections/impact-dashboard";
import { Projects } from "@/components/sections/projects";
import { CaseStudy } from "@/components/sections/case-study";
import { AiLab } from "@/components/sections/ai-lab";
import { Research } from "@/components/sections/research";
import { Experience } from "@/components/sections/experience";
import { Certifications } from "@/components/sections/certifications";
import { Resume } from "@/components/sections/resume";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <ImpactDashboard />
        <Projects />
        <CaseStudy />
        <AiLab />
        <Research />
        <Experience />
        <Certifications />
        <Resume />
      </main>
      <Contact />
      <Footer />
    </>
  );
}
