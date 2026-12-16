import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import AIShowcase from "@/components/AIShowcase";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Timeline from "@/components/Timeline";
import Recognition from "@/components/Recognition";
import Contact from "@/components/Contact";

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <AIShowcase />
        <Projects />
        <TechStack />
        <Timeline />
        <Recognition />
      </main>
      <Contact />
      <Analytics />
    </>
  );
}
