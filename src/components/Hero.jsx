"use client";

import {
  useEffect,
  useRef,
} from "react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import MagneticButton from "./MagneticButton";

export default function Hero() {

  /* =========================
     REFS
  ========================= */

  const badgeRef = useRef(null);

  const titleRef = useRef(null);

  const subtitleRef = useRef(null);

  const buttonsRef = useRef(null);

  const imageRef = useRef(null);

  const heroRef = useRef(null);

  const glowRef = useRef(null);

  const bgTitleRef = useRef(null);

  const floatingOrb1 = useRef(null);

  const floatingOrb2 = useRef(null);

  /* =========================
     EFFECTS
  ========================= */

  useEffect(() => {

    gsap.to(imageRef.current, {
  y: "-=18",

  repeat: -1,

  yoyo: true,

  duration: 3,

  ease: "sine.inOut",
});

    gsap.registerPlugin(
      ScrollTrigger
    );

    /* =========================
       INTRO TIMELINE
    ========================= */

    const tl = gsap.timeline({
      delay: 3,
    });

    tl.fromTo(
      badgeRef.current,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      }
    )

      .fromTo(
        bgTitleRef.current,
        {
          opacity: 0,
          scale: 1.08,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 2,
          ease: "power3.out",
        },
        "-=1"
      )

      .fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 80,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.6,
          ease: "power4.out",
        },
        "-=1.5"
      )

      .fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=1.1"
      )

      .fromTo(
        buttonsRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.9"
      )

      .fromTo(
        imageRef.current,
        {
          opacity: 0,
          scale: 0.88,
          y: 80,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 2,
          ease: "power4.out",
        },
        "-=1.3"
      );

    /* =========================
       FLOATING ORBS
    ========================= */

    gsap.to(floatingOrb1.current, {
      y: -40,
      x: 20,

      repeat: -1,
      yoyo: true,

      duration: 6,

      ease: "sine.inOut",
    });

    gsap.to(floatingOrb2.current, {
      y: 30,
      x: -30,

      repeat: -1,
      yoyo: true,

      duration: 8,

      ease: "sine.inOut",
    });

    /* =========================
       MOUSE PARALLAX
    ========================= */

    const handleMouseMove = (e) => {

      const x =
        (e.clientX -
          window.innerWidth / 2)
        * 0.01;

      const y =
        (e.clientY -
          window.innerHeight / 2)
        * 0.01;

      gsap.to(imageRef.current, {
        x,
        y,

        duration: 1.5,

        ease: "power3.out",
      });

      gsap.to(glowRef.current, {
        x: x * 2,
        y: y * 2,

        duration: 1.8,

        ease: "power3.out",
      });

      gsap.to(floatingOrb1.current, {
        x: x * 1.5,
        y: y * 1.5,

        duration: 2,
      });

      gsap.to(floatingOrb2.current, {
        x: -x * 1.5,
        y: -y * 1.5,

        duration: 2,
      });

    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    /* =========================
       SCROLL PARALLAX
    ========================= */

    gsap.to(imageRef.current, {
      y: 140,

      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(glowRef.current, {
      scale: 1.4,

      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(bgTitleRef.current, {
      y: -120,

      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    return () =>
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

  }, []);

  /* =========================
     COMPONENT
  ========================= */

  return (
    <section
      ref={heroRef}
      className="section-fade"
      style={{
        position: "relative",

        width: "100%",

        minHeight: "140vh",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        overflow: "hidden",

        textAlign: "center",

        paddingTop: "10rem",
      }}
    >

      {/* =========================
          FLOATING ORBS
      ========================= */}

      <div
        ref={floatingOrb1}
        style={{
          position: "absolute",

          top: "12%",
          left: "10%",

          width: 260,
          height: 260,

          borderRadius: "50%",

          background:
            "rgba(168,85,247,0.12)",

          filter: "blur(120px)",

          pointerEvents: "none",
        }}
      />

      <div
        ref={floatingOrb2}
        style={{
          position: "absolute",

          right: "8%",
          bottom: "15%",

          width: 220,
          height: 220,

          borderRadius: "50%",

          background:
            "rgba(255,255,255,0.06)",

          filter: "blur(120px)",

          pointerEvents: "none",
        }}
      />

      {/* cinematic light sweep */}
        <div
          style={{
            position: "absolute",

            top: "-20%",
            left: "50%",

            transform:
              "translateX(-50%) rotate(8deg)",

            width: "120%",
            height: 400,

            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.08), transparent)",

            filter: "blur(40px)",

            opacity: 0.35,

            pointerEvents: "none",
          }}
        />

      {/* =========================
          MAIN GLOW
      ========================= */}

      <div
        ref={glowRef}
        style={{
          position: "absolute",

          width: 900,
          height: 900,

          background:
            "radial-gradient(circle, rgba(120,119,198,0.18), transparent 70%)",

          filter: "blur(160px)",

          borderRadius: "50%",

          pointerEvents: "none",
        }}
      />

      {/* =========================
          CINEMATIC VIGNETTE
      ========================= */}

      <div
        style={{
          position: "absolute",

          inset: 0,

        background:
          `
            radial-gradient(circle at center,
            transparent 38%,
            rgba(0,0,0,0.82)),

            linear-gradient(
              to bottom,
              rgba(0,0,0,0.35),
              transparent 20%,
              transparent 80%,
              rgba(0,0,0,0.4)
            )
          `,

          pointerEvents: "none",
        }}
      />

      {/* =========================
          MASSIVE BG TITLE
      ========================= */}

      <h1
        ref={bgTitleRef}
        style={{
          position: "absolute",

          top: "45%",
          left: "50%",

          transform:
            "translate(-50%, -50%)",

          fontSize: "26vw",

          fontWeight: 900,

          letterSpacing: "-0.1em",

          color:
            "rgba(255,255,255,0.018)",

          whiteSpace: "nowrap",

          pointerEvents: "none",

          zIndex: 0,
        }}
      >
        NOVA
      </h1>

      {/* atmosphere particles */}
        <div
          style={{
            position: "absolute",
            inset: 0,

            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",

            backgroundSize: "120px 120px",

            opacity: 0.06,

            pointerEvents: "none",
          }}
        />

      {/* =========================
          CONTENT
      ========================= */}

      <div
        className="container-center"
        style={{
          position: "sticky",
          top: "8rem",

          zIndex: 2,

          display: "flex",

          flexDirection: "column",

          alignItems: "center",
        }}
      >

        {/* badge */}
        <p
          ref={badgeRef}
          style={{
            color: "#86868b",

            fontSize: "0.8rem",

            letterSpacing: "0.25em",

            marginBottom: "2rem",

            textTransform: "uppercase",
          }}
        >
          Introducing NOVA X
        </p>

        {/* title */}
        <h1
          ref={titleRef}
          className="text-white font-black cinematic-title"
          style={{
            fontSize:
              "clamp(5rem,13vw,11rem)",
          }}
        >
          Built for
          <br />

          <span
            style={{
              background:
                "linear-gradient(to bottom, #ffffff, #9ca3af)",

              WebkitBackgroundClip:
                "text",

              WebkitTextFillColor:
                "transparent",
            }}
          >
            Apple Intelligence.
          </span>

        </h1>

        {/* subtitle */}
        <p
          ref={subtitleRef}
          className="apple-subtitle"
          style={{
            maxWidth: 620,

            marginTop: "2rem",
          }}
        >
          Built with aerospace-grade
          titanium and engineered for
          the next generation of
          performance.
        </p>

        {/* buttons */}
        <div
          ref={buttonsRef}
          style={{
            display: "flex",

            alignItems: "center",

            justifyContent: "center",

            gap: "1rem",

            marginTop: "3rem",

            flexWrap: "wrap",
          }}
        >

          <MagneticButton>
            Pre-order
          </MagneticButton>

          <button
            className="glass-premium hover-lift"
            style={{
              position: "relative",

              overflow: "hidden",

              padding: "1rem 2.4rem",

              borderRadius: "999px",

              color: "white",

              fontWeight: 600,

              fontSize: "0.72rem",

              letterSpacing: "0.18em",

              textTransform: "uppercase",
            }}
          >
            Learn More
          </button>

        </div>

        {/* mini info */}
        <div
          style={{
            display: "flex",

            gap: "2rem",

            flexWrap: "wrap",

            justifyContent: "center",

            marginTop: "2.5rem",

            color: "#6b7280",

            fontSize: "0.72rem",

            letterSpacing: "0.12em",

            textTransform: "uppercase",
          }}
        >
          <span>1 Year Warranty</span>

          <span>Free Delivery</span>

          <span>Secure Checkout</span>
        </div>

        {/* phone image */}
        <div
          style={{
            position: "relative",

            marginTop: "5rem",
          }}
        >

          {/* phone glow */}
          <div
            style={{
              position: "absolute",

              top: "50%",
              left: "50%",

              transform:
                "translate(-50%,-50%)",

              width: 520,
              height: 520,

              background:
                "rgba(120,119,198,0.22)",

              filter: "blur(120px)",

              borderRadius: "50%",

              pointerEvents: "none",
            }}
          />

          {/* reflection */}
          <div
            style={{
              position: "absolute",

              top: "-5%",
              left: "50%",

              transform:
                "translateX(-50%)",

              width: 260,
              height: 120,

              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.18), transparent)",

              filter: "blur(30px)",

              borderRadius: "50%",

              pointerEvents: "none",
            }}
          />

          {/* image */}
          <img
            ref={imageRef}
            src="/phone.png"
            alt="NOVA X"
            style={{
              position: "relative",

              width:
                "clamp(300px,38vw,620px)",

              filter:
                "drop-shadow(0 60px 120px rgba(0,0,0,0.9))",

              willChange: "transform",
            }}
          />

        </div>

      </div>

      {/* =========================
          SCROLL HINT
      ========================= */}

      <div
        style={{
          position: "absolute",

          bottom: "2rem",

          left: "50%",

          transform:
            "translateX(-50%)",

          opacity: 0.35,

          display: "flex",

          flexDirection: "column",

          alignItems: "center",

          gap: "0.6rem",
        }}
      >

        <p
          style={{
            color: "#86868b",

            fontSize: "0.65rem",

            letterSpacing: "0.3em",

            textTransform: "uppercase",
          }}
        >
          Scroll
        </p>

        <div
          style={{
            width: 1,

            height: 40,

            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)",
          }}
        />

      </div>

    </section>
  );
}