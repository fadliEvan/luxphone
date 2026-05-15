"use client";

const TESTIMONIALS = [
  {
    text: "The most impressive smartphone experience ever created.",
    author: "The Verge",
  },
  {
    text: "A new benchmark for premium smartphones.",
    author: "TechRadar",
  },
  {
    text: "Minimalism meets futuristic engineering.",
    author: "Wired",
  },
];

export default function Testimonials() {
  return (
    <section
      style={{
        padding: "14rem 0",
      }}
    >
      <div className="container-center">

        <h2
          className="text-white font-black"
          style={{
            fontSize: "clamp(4rem,9vw,7rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.08em",
            marginBottom: "5rem",
          }}
        >
          Loved by
          <br />
          professionals.
        </h2>

        <div
          style={{
            display: "grid",
            gap: "2rem",
          }}
        >
          {TESTIMONIALS.map((item) => (
            <div
              key={item.author}
              style={{
                borderTop:
                  "1px solid rgba(255,255,255,0.08)",
                paddingTop: "2rem",
              }}
            >
              <h3
                className="text-white"
                style={{
                  fontSize: "clamp(1.8rem,3vw,3rem)",
                  lineHeight: 1.3,
                  letterSpacing: "-0.04em",
                  maxWidth: 900,
                }}
              >
                “{item.text}”
              </h3>

              <p
                style={{
                  color: "#86868b",
                  marginTop: "1rem",
                }}
              >
                {item.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}