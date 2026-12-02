import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import IntroBio from "@/components/sections/IntroBio";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import BannerCTA from "@/components/sections/BannerCTA";
import Experience from "@/components/sections/Experience";
import FounderStory from "@/components/sections/FounderStory";
import Process from "@/components/sections/Process";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Testimonial from "@/components/sections/Testimonial";
import Blog from "@/components/sections/Blog";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0c0e12] text-white selection:bg-[#fe5a00] selection:text-white">
      <Navbar />

      <main className="flex flex-col">
        <Hero />
        <IntroBio />
        <Services />
        <Projects />
        <BannerCTA />
        <Experience />
        <FounderStory />
        <Process />
        <Pricing />
        <FAQ />
        <Testimonial />
        <Blog />
      </main>

      <Footer />
    </div>
  );
}
