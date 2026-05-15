"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SPECS = [
  {
    title: "A19 Pro Chip",
    desc: "Built for Apple Intelligence.",
  },
  {
    title: "48MP Fusion Camera",
    desc: "Capture cinematic detail.",
  },
  {
    title: "Titanium Design",
    desc: "Strength. Lightness. Elegance.",
  },
  {
    title: "All-day Battery",
    desc: "Power that lasts longer.",
  },
];

export default function Specs() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const items =
      sectionRef.current.querySelectorAll(".spec-item");

    gsap.fromTo(
      items,
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.18,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "14rem 0",
        position: "relative",
      }}
    >
      <div className="container-center">

        <div
          style={{
            textAlign: "center",
            marginBottom: "7rem",
          }}
        >
          <p
            style={{
              color: "#86868b",
              fontSize: "0.8rem",
              marginBottom: "1.5rem",
              letterSpacing: "-0.01em",
            }}
          >
            Built for the future.
          </p>

          <h2
            className="text-white font-black"
            style={{
              fontSize: "clamp(4rem,10vw,8rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.08em",
            }}
          >
            Pro beyond.
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          {SPECS.map((item) => (
            <div
              key={item.title}
              className="spec-item"
              style={{
                borderBottom:
                  "1px solid rgba(255,255,255,0.08)",
                paddingBottom: "2rem",
              }}
            >
              <h3
                className="text-white font-semibold"
                style={{
                  fontSize: "clamp(2rem,4vw,4rem)",
                  letterSpacing: "-0.05em",
                  marginBottom: "0.7rem",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#86868b",
                  fontSize: "1rem",
                  lineHeight: 1.7,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}