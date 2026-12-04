import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ProjectsSection from "@/components/ProjectsSection";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#060913] text-slate-100">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={null}>
          <ProjectsSection />
        </Suspense>
        <Education />
        <Contact />
      </main>

      <Footer />

      {/* Global interactive overlays */}
      <Suspense fallback={null}>
        <CommandPalette />
        <ChatWidget />
      </Suspense>
    </div>
  );
}
