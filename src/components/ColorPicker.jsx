"use client";

import { useState } from "react";
import gsap from "gsap";

const COLORS = [
  {
    name: "Black Titanium",
    image: "/iphone-black.png",
  },
  {
    name: "Natural Titanium",
    image: "/iphone-natural.png",
  },
  {
    name: "White Titanium",
    image: "/iphone-white.png",
  },
];

export default function ColorPicker() {
  const [active, setActive] =
    useState(COLORS[0]);

  const handleSwitch = (item) => {
    gsap.fromTo(
      ".iphone-image",
      {
        opacity: 0,
        scale: 0.94,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
      }
    );

    setActive(item);
  };

  return (
    <section
      style={{
        padding: "14rem 0",
        textAlign: "center",
      }}
    >
      <div className="container-center">

        <p
          style={{
            color: "#86868b",
            marginBottom: "1.5rem",
          }}
        >
          Four titanium finishes.
        </p>

        <h2
          className="text-white font-black"
          style={{
            fontSize: "clamp(4rem,10vw,8rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.08em",
            marginBottom: "5rem",
          }}
        >
          Take your pick.
        </h2>

        <img
          key={active.image}
          src={active.image}
          alt={active.name}
          className="iphone-image"
          style={{
            width: "clamp(260px,32vw,500px)",
            margin: "0 auto",
            display: "block",
          }}
        />

        <div
          style={{
            marginTop: "4rem",
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          {COLORS.map((item) => (
            <button
              key={item.name}
              onClick={() => handleSwitch(item)}
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                border:
                  "1px solid rgba(255,255,255,0.1)",
                background:
                  item.name ===
                  "Black Titanium"
                    ? "#2c2c2e"
                    : item.name ===
                      "Natural Titanium"
                    ? "#8e8e93"
                    : "#f5f5f7",
              }}
            />
          ))}
        </div>

        <p
          style={{
            color: "#86868b",
            marginTop: "2rem",
            fontSize: "0.95rem",
          }}
        >
          {active.name}
        </p>

      </div>
    </section>
  );
}