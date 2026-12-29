import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import Projects from "../components/home/Projects";
import Contact from "../components/home/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08080d]">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Contact />
    </main>
  );
}