"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FEATURES = [
  {
    icon: "📸",
    title: "200MP Camera",
    desc: "Capture cinematic photography with flagship AI enhancement and ultra detailed clarity.",
    hover: "hover:border-purple-500/40",
    glow: "from-purple-500/10",
  },
  {
    icon: "⚡",
    title: "Ultra Performance",
    desc: "Powered by next generation AI processing for extreme speed and responsiveness.",
    hover: "hover:border-cyan-500/40",
    glow: "from-cyan-500/10",
  },
  {
    icon: "🔋",
    title: "48H Battery",
    desc: "Intelligent battery optimization with ultra fast charging technology.",
    hover: "hover:border-purple-500/40",
    glow: "from-purple-500/10",
  },
];

export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const cards = sectionRef.current.querySelectorAll(".feat-card");
    gsap.fromTo(cards,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.18, ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%" } }
    );
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "11rem 0", overflow: "hidden" }}>

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-600/8 blur-[200px] rounded-full pointer-events-none" />

      {/* Container — CSS class guarantees centering */}
      <div className="container-center" style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p className="text-purple-400 uppercase tracking-[0.35em] text-xs" style={{ marginBottom: "1.25rem" }}>
            Premium Experience
          </p>
          <h2 className="text-white font-black" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", lineHeight: 0.92, letterSpacing: "-0.05em" }}>
            Powerful<br />Features
          </h2>
          <div style={{ width: 64, height: 1, background: "linear-gradient(to right, transparent, #a855f7, transparent)", margin: "2rem auto" }} />
          <p className="text-zinc-400 uppercase tracking-[0.12em]" style={{ fontSize: "0.8rem", lineHeight: 2, maxWidth: 480, margin: "0 auto" }}>
            Designed for creators, gamers, and professionals who demand uncompromising performance.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`feat-card group relative backdrop-blur-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${f.hover}`}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 28,
                padding: "2.5rem",
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${f.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1.75rem" }}>{f.icon}</div>
                <h3 className="text-white font-black" style={{ fontSize: "1.5rem", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
                  {f.title}
                </h3>
                <div style={{ width: 32, height: 1, background: "rgba(255,255,255,0.2)", marginBottom: "1.25rem" }} />
                <p className="text-zinc-400 uppercase tracking-[0.08em]" style={{ fontSize: "0.72rem", lineHeight: 2 }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}