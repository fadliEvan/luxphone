import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import PhoneModel from "@/components/PhoneModel";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import TextReveal from "@/components/TextReveal";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

import Specs from "@/components/Specs";
import ColorPicker from "@/components/ColorPicker";
import Testimonials from "@/components/Testimonials";
import PreOrder from "@/components/PreOrder";

export default function Home() {
  return (
    <main
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        overflowX: "hidden",
        color: "white",
        background: "#050505",
      }}
    >

      {/* Ambient Background */}
      <ParticleBackground />

      {/* Global UI */}
      <Loader />
      <Cursor />
      <Navbar />

      {/* Main Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >

        {/* Hero */}
        <Hero />

        {/* Premium Specs */}
        <Specs />

        {/* Titanium Color Section */}

        {/* Features */}
        <Features />

        {/* 3D Product Showcase */}
        <PhoneModel />

        {/* Editorial Testimonials */}
        <Testimonials />

        {/* Cinematic Text Reveal */}
        <TextReveal />

        {/* Final CTA */}
        <PreOrder />

        {/* Footer */}
        <Footer />

      </div>

    </main>
  );
}