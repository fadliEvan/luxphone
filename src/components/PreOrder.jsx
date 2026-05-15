"use client";

export default function PreOrder() {
  return (
    <section
      style={{
        padding: "16rem 0",
        textAlign: "center",
      }}
    >
      <div className="container-center">

        <p
          style={{
            color: "#86868b",
            marginBottom: "1rem",
          }}
        >
          Available September 2026
        </p>

        <h2
          className="text-white font-black"
          style={{
            fontSize: "clamp(4rem,11vw,9rem)",
            lineHeight: 0.88,
            letterSpacing: "-0.09em",
          }}
        >
          iPhone.
          <br />
          Reimagined.
        </h2>

        <button
          style={{
            marginTop: "3rem",
            padding: "1rem 2.4rem",
            borderRadius: "999px",
            background: "white",
            color: "black",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        >
          Pre-order
        </button>

      </div>
    </section>
  );
}