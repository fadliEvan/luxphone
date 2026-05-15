"use client";

import { useRef } from "react";
import gsap from "gsap";

export default function MagneticButton({
  children,
  className = "",
}) {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const btn = buttonRef.current;

    if (!btn) return;

    const rect = btn.getBoundingClientRect();

    const x =
      e.clientX - (rect.left + rect.width / 2);

    const y =
      e.clientY - (rect.top + rect.height / 2);

    gsap.to(btn, {
      x: x * 0.18,
      y: y * 0.18,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "expo.out",
    });
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "999px",
        padding: "1rem 2.4rem",
        background:
          "linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(235,235,235,0.88))",
        color: "#000",
        fontWeight: 700,
        fontSize: "0.72rem",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        border: "1px solid rgba(255,255,255,0.7)",
        backdropFilter: "blur(20px)",
        boxShadow:
          `
          0 10px 40px rgba(168,85,247,0.18),
          0 0 80px rgba(168,85,247,0.12),
          inset 0 1px 0 rgba(255,255,255,0.8)
          `,
        transition:
          "transform 0.4s ease, box-shadow 0.4s ease",
      }}
    >

      {/* shine sweep */}
      <span
        style={{
          position: "absolute",
          top: 0,
          left: "-120%",
          width: "70%",
          height: "100%",
          background:
            "linear-gradient(to right, transparent, rgba(255,255,255,0.7), transparent)",
          transform: "skewX(-20deg)",
          transition: "1s",
        }}
        className="shine"
      />

      {/* glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "999px",
          background:
            "radial-gradient(circle at top, rgba(255,255,255,0.45), transparent 70%)",
          opacity: 0.8,
        }}
      />

      <span
        style={{
          position: "relative",
          zIndex: 2,
        }}
      >
        {children}
      </span>
    </button>
  );
}