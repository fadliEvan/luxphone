"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TextReveal() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const items = sectionRef.current.querySelectorAll(".reveal-item");
    gsap.fromTo(items,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, stagger: 0.18, ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
    );
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "13rem 0", overflow: "hidden" }}>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-purple-500/8 blur-[240px] rounded-full pointer-events-none" />

      <div className="container-center" style={{ position: "relative", zIndex: 1, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>

        <p className="reveal-item text-purple-400 uppercase tracking-[0.35em]" style={{ fontSize: "0.7rem", marginBottom: "2rem" }}>
          Future Experience
        </p>

        <h2 className="reveal-item text-white font-black" style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)", lineHeight: 0.88, letterSpacing: "-0.06em" }}>
          Beyond
          <br />
          <span style={{ background: "linear-gradient(to right, #fff, #e9d5ff, #a5f3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            smartphones.
          </span>
        </h2>

        <div className="reveal-item" style={{ width: 80, height: 1, background: "linear-gradient(to right, transparent, #a855f7, transparent)", margin: "2.5rem auto" }} />

        <p className="reveal-item text-zinc-400 uppercase tracking-[0.12em]" style={{ fontSize: "0.8rem", lineHeight: 2, maxWidth: 560 }}>
          NOVA X is engineered to create a seamless connection between performance, elegance, and futuristic innovation.
        </p>

        <div className="reveal-item" style={{ marginTop: "3.5rem" }}>
          <button
            className="hover:scale-105 transition-transform duration-500"
            style={{ padding: "1.25rem 2.5rem", borderRadius: 999, background: "white", color: "black", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", boxShadow: "0 0 80px rgba(255,255,255,0.12)" }}
          >
            Explore Future
          </button>
        </div>

      </div>
    </section>
  );
}