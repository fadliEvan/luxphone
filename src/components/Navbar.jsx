"use client";

import {
  useEffect,
  useState,
} from "react";

import gsap from "gsap";

const NAV_LINKS = [
  "Home",
  "Features",
  "Design",
  "Specs",
];

export default function Navbar() {

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  /* =========================
     HOVER ANIMATION
  ========================= */

  const handleHover = (e) => {

    gsap.to(e.currentTarget, {
      y: -2,
      duration: 0.3,
      ease: "power3.out",
    });

  };

  const handleLeave = (e) => {

    gsap.to(e.currentTarget, {
      y: 0,
      duration: 0.3,
      ease: "power3.out",
    });

  };

  return (
    <nav
      style={{
        position: "fixed",

        top: "1.25rem",

        left: 0,
        right: 0,

        width: "100%",

        zIndex: 100,
      }}
    >

      <div className="container-center">

        <div
          className="glass-premium"
          style={{

            display: "grid",

            gridTemplateColumns:
              "1fr auto 1fr",

            alignItems: "center",

            padding:
              scrolled
                ? "0.9rem 1.8rem"
                : "1rem 2rem",

            borderRadius: 999,

            background:
              scrolled
                ? "rgba(5,5,5,0.82)"
                : "rgba(255,255,255,0.04)",

            border:
              "1px solid rgba(255,255,255,0.08)",

            backdropFilter:
              "blur(40px)",

            boxShadow:
              scrolled
                ? "0 10px 50px rgba(0,0,0,0.45)"
                : "0 8px 32px rgba(0,0,0,0.4)",

            transition:
              "all 0.5s ease",
          }}
        >

          {/* =========================
              LOGO
          ========================= */}

          <div
            style={{
              display: "flex",

              alignItems: "center",

              gap: "0.7rem",
            }}
          >

            {/* glow dot */}
            <div
              style={{
                width: 8,
                height: 8,

                borderRadius: "50%",

                background: "#a855f7",

                boxShadow:
                  "0 0 20px rgba(168,85,247,0.8)",
              }}
            />

            {/* logo text */}
            <span
              className="text-white font-black"
              style={{
                fontSize: "0.9rem",

                letterSpacing: "0.35em",
              }}
            >
              NOVA
            </span>

          </div>

          {/* =========================
              CENTER LINKS
          ========================= */}

          <div
            style={{
              display: "flex",

              alignItems: "center",

              gap: "2.5rem",
            }}
          >

            {NAV_LINKS.map((link) => (
              <a
                key={link}

                href="#"

                onMouseEnter={handleHover}

                onMouseLeave={handleLeave}

                className="text-zinc-400 hover:text-white transition-colors duration-300"

                style={{
                  fontSize: "0.7rem",

                  textTransform:
                    "uppercase",

                  letterSpacing: "0.2em",

                  display: "inline-block",

                  position: "relative",
                }}
              >
                {link}
              </a>
            ))}

          </div>

          {/* =========================
              RIGHT SIDE
          ========================= */}

          <div
            style={{
              display: "flex",

              alignItems: "center",

              justifyContent: "flex-end",

              gap: "1.25rem",
            }}
          >

            {/* pricing */}
            <div
              style={{
                textAlign: "right",
              }}
            >

              <p
                className="text-zinc-600"
                style={{
                  fontSize: "0.55rem",

                  textTransform:
                    "uppercase",

                  letterSpacing: "0.3em",
                }}
              >
                Starting At
              </p>

              <p
                className="text-white font-semibold"
                style={{
                  fontSize: "0.85rem",
                }}
              >
                $999
              </p>

            </div>

            {/* CTA */}
            <button
              className="hover-lift"

              style={{
                position: "relative",

                overflow: "hidden",

                padding:
                  "0.75rem 1.6rem",

                borderRadius: 999,

                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(235,235,235,0.9))",

                color: "#000",

                fontWeight: 700,

                fontSize: "0.65rem",

                textTransform:
                  "uppercase",

                letterSpacing: "0.16em",

                boxShadow:
                  "0 0 40px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
              }}
            >

              {/* shine */}
              <div
                style={{
                  position: "absolute",

                  top: 0,
                  left: "-120%",

                  width: "70%",
                  height: "100%",

                  background:
                    "linear-gradient(to right, transparent, rgba(255,255,255,0.7), transparent)",

                  transform:
                    "skewX(-20deg)",
                }}
              />

              <span
                style={{
                  position: "relative",
                  zIndex: 2,
                }}
              >
                Order Now
              </span>

            </button>

          </div>

        </div>

      </div>

    </nav>
  );
}