import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { ResumeCTA } from "@/components/portfolio/ResumeCTA";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { Loader } from "@/components/portfolio/Loader";
import { CursorGlow } from "@/components/portfolio/CursorGlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tanu Sharma — CSE Student, Web Developer & Networking Enthusiast" },
      {
        name: "description",
        content:
          "Portfolio of Tanu Sharma — Computer Science Engineering student, web developer, problem solver, and CCNA-trained networking enthusiast.",
      },
      { property: "og:title", content: "Tanu Sharma — Premium Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Modern web experiences, algorithmic problem solving, and networking know-how — all in one place.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Loader />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
