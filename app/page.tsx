import About from "@/components/landing/About";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Navbar from "@/components/landing/Navbar";
import Projects from "@/components/landing/Projects";
import Services from "@/components/landing/Services";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <About />
        <Projects />
        <HowItWorks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
