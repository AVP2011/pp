import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import About from "@/components/sections/About";
import FlagshipProject from "@/components/sections/FlagshipProject";
import ScrollStackCards from "@/components/sections/ScrollStackCards";
import Projects from "@/components/sections/Projects";
import OpenSource from "@/components/sections/OpenSource";
import Experience from "@/components/sections/Experience";
import Learning from "@/components/sections/Learning";
import Certifications from "@/components/sections/Certifications";
import GitHubStats from "@/components/sections/GitHubStats";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <About />
      <FlagshipProject />
      <ScrollStackCards />
      <Projects />
      <OpenSource />
      <Experience />
      <Learning />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
