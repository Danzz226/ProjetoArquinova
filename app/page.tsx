"use client";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Differentials from "./components/Differentials";
import ParallaxSection from "./components/ParallaxSection";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import CTAFinal from "./components/CTAFinal";
import Footer from "./components/Footer";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Reveal on scroll observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Differentials />
      <ParallaxSection />
      <Portfolio />
      <Process />
      <CTAFinal />
      <Footer />
    </main>
  );
}
