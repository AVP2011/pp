import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import ScrollStackCards from "@/components/sections/ScrollStackCards";
import OpenSource from "@/components/sections/OpenSource";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-white/20 selection:text-white">
      <Navbar />
      <HeroSection />
      <About />
      <Projects />
      <ScrollStackCards />
      <OpenSource />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
