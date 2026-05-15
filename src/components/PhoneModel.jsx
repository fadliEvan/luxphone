"use client";

import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  Environment,
  Float,
  useGLTF,
} from "@react-three/drei";

import {
  useRef,
  useEffect,
  useState,
} from "react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =========================
   COLORS
========================= */

const COLORS = [
  {
    name: "Black Titanium",
    color: "#2b2b2b",
  },

  {
    name: "Natural Titanium",
    color: "#8f8f94",
  },

  {
    name: "White Titanium",
    color: "#f5f5f7",
  },
];

/* =========================
   3D MODEL
========================= */

function Model({ color }) {
  const { scene } =
    useGLTF("/models/iphone.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {

        child.material.color.set(color);

        /* titanium material */
        child.material.metalness = 1;

        child.material.roughness = 0.12;

        child.material.envMapIntensity = 2.8;

      }
    });
  }, [scene, color]);

  return (
    <Float
      speed={1.8}
      rotationIntensity={0.55}
      floatIntensity={1.4}
    >
      <primitive
        object={scene}
        scale={14}
        rotation={[0.1, 0.5, 0]}
      />
    </Float>
  );
}

/* =========================
   MAIN COMPONENT
========================= */

export default function PhoneModel() {

  const sectionRef = useRef(null);

  const canvasRef = useRef(null);

  const titleRef = useRef(null);

  const [active, setActive] =
    useState(COLORS[0]);

  useEffect(() => {

    gsap.registerPlugin(ScrollTrigger);

    /* reveal animation */
    gsap.fromTo(
      ".phone-reveal",
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.18,
        duration: 1.4,
        ease: "power4.out",

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );

    /* cinematic scale */
    gsap.to(canvasRef.current, {
      scale: 1.08,

      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
    });

    /* typography parallax */
    gsap.to(titleRef.current, {
      y: -120,
      opacity: 0.08,

      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-fade"
      style={{
        padding: "14rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* =========================
          AMBIENT BACKGROUND
      ========================= */}

      <div
        style={{
          position: "absolute",

          left: "50%",
          top: "50%",

          transform:
            "translate(-50%, -50%)",

          width: 900,
          height: 900,

          borderRadius: "50%",

          background:
            `${active.color}22`,

          filter: "blur(180px)",

          transition: "1s ease",

          pointerEvents: "none",
        }}
      />

      {/* =========================
          GIANT TYPOGRAPHY
      ========================= */}

      <h1
        ref={titleRef}
        style={{
          position: "absolute",

          top: "8%",
          left: "50%",

          transform:
            "translateX(-50%)",

          fontSize: "18vw",

          fontWeight: 900,

          letterSpacing: "-0.1em",

          color:
            "rgba(255,255,255,0.025)",

          pointerEvents: "none",

          whiteSpace: "nowrap",

          zIndex: 0,
        }}
      >
        TITANIUM
      </h1>

      {/* =========================
          CONTENT
      ========================= */}

      <div
        className="container-center"
        style={{
          position: "relative",
          zIndex: 2,
        }}
      >

        {/* =========================
            HEADER
        ========================= */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "5rem",
          }}
        >

          <p
            className="phone-reveal"
            style={{
              color: "#86868b",

              marginBottom: "1.5rem",

              fontSize: "0.95rem",
            }}
          >
            Precision-crafted titanium.
          </p>

          <h2
            className="phone-reveal text-white font-black cinematic-title"
            style={{
              fontSize:
                "clamp(4rem,10vw,8rem)",
            }}
          >
            Take your pick.
          </h2>

        </div>

        {/* =========================
            3D SHOWCASE
        ========================= */}

        <div
          ref={canvasRef}
          className="phone-reveal"
          style={{
            width: "100%",
            height: "760px",

            position: "relative",

            transformStyle:
              "preserve-3d",
          }}
        >

          {/* cinematic glow */}
          <div
            style={{
              position: "absolute",

              left: "50%",
              top: "50%",

              transform:
                "translate(-50%, -50%)",

              width: 540,
              height: 540,

              borderRadius: "50%",

              background:
                `${active.color}55`,

              filter: "blur(140px)",

              pointerEvents: "none",
            }}
          />

          {/* soft overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,

              background:
                "radial-gradient(circle at center, rgba(255,255,255,0.02), transparent 70%)",

              pointerEvents: "none",

              zIndex: 2,
            }}
          />

          <Canvas
            gl={{
              alpha: true,
            }}

            camera={{
              position: [0, 0, 3.2],
            }}
          >

            {/* =========================
                LIGHTING
            ========================= */}

            <ambientLight intensity={1.4} />

            <directionalLight
              position={[5, 5, 5]}
              intensity={3.2}
            />

            <directionalLight
              position={[-5, -5, 5]}
              intensity={1.2}
            />

            <spotLight
              position={[0, 10, 5]}
              intensity={2}
              angle={0.3}
              penumbra={1}
            />

            {/* =========================
                ENVIRONMENT
            ========================= */}

            <Environment preset="studio" />

            {/* =========================
                MODEL
            ========================= */}

            <Model
              color={active.color}
            />

            {/* =========================
                CONTROLS
            ========================= */}

            <OrbitControls
              enableZoom={false}
              autoRotate
              autoRotateSpeed={0.8}
            />

          </Canvas>

        </div>

        {/* =========================
            COLOR SELECTORS
        ========================= */}

        <div
          className="phone-reveal"
          style={{
            display: "flex",

            justifyContent: "center",

            gap: "1rem",

            marginTop: "2rem",
          }}
        >
          {COLORS.map((item) => (
            <button
              key={item.name}

              onClick={() =>
                setActive(item)
              }

              style={{
                width: 58,
                height: 58,

                borderRadius: "50%",

                background: item.color,

                border:
                  active.name === item.name
                    ? "2px solid white"
                    : "1px solid rgba(255,255,255,0.1)",

                transition: "0.4s ease",

                boxShadow:
                  active.name === item.name
                    ? "0 0 30px rgba(255,255,255,0.2)"
                    : "none",
              }}
            />
          ))}
        </div>

        {/* active color */}
        <p
          className="phone-reveal"
          style={{
            textAlign: "center",

            color: "#86868b",

            marginTop: "1.5rem",

            fontSize: "0.95rem",
          }}
        >
          {active.name}
        </p>

      </div>

    </section>
  );
}