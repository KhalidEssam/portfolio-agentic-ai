"use client";

import { useArabic } from "@/hooks/useArabic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Founder from "@/components/Founder";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import MotionProvider from "@/components/ui/MotionProvider";

export default function Home() {
  const ar = useArabic();
  return (
    <MotionProvider>
      <a className="skip-link" href="#projects">{ar ? "انتقل إلى المشاريع" : "Skip to projects"}</a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Founder />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </MotionProvider>
  );
}
