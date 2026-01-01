import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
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
      <Projects />
      <Experience />
      <Certifications />
      <GitHubStats />
      <Contact />
      <Footer />
    </main>
  );
}
