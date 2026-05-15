"use client";

const NAV_LINKS = ["Features", "Design", "Specs", "Order"];
const SOCIAL_LINKS = ["Instagram", "Twitter", "Contact"];

export default function Footer() {
  return (
    <footer style={{ position: "relative", borderTop: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>

      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[400px] bg-purple-500/8 blur-[180px] rounded-full pointer-events-none" />

      <div className="container-center" style={{ position: "relative", zIndex: 1, padding: "5rem var(--px)" }}>

        {/* 3-col grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "3rem", alignItems: "start" }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.25rem" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#a855f7" }} />
              <span className="text-white font-black" style={{ fontSize: "1.2rem", letterSpacing: "0.35em" }}>NOVA</span>
            </div>
            <p className="text-zinc-500 uppercase tracking-[0.12em]" style={{ fontSize: "0.7rem", lineHeight: 2, maxWidth: 200 }}>
              Future luxury smartphone engineered for next generation creators.
            </p>
          </div>

          {/* Nav */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <p className="text-zinc-600 uppercase tracking-[0.3em]" style={{ fontSize: "0.6rem", marginBottom: "0.5rem" }}>Navigation</p>
            {NAV_LINKS.map((link) => (
              <a key={link} href="#" className="text-zinc-400 hover:text-purple-300 transition-colors duration-300 uppercase tracking-[0.2em]" style={{ fontSize: "0.72rem" }}>
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-end" }}>
            <p className="text-zinc-600 uppercase tracking-[0.3em]" style={{ fontSize: "0.6rem", marginBottom: "0.5rem" }}>Connect</p>
            {SOCIAL_LINKS.map((link) => (
              <a key={link} href="#" className="text-zinc-400 hover:text-purple-300 transition-colors duration-300 uppercase tracking-[0.2em]" style={{ fontSize: "0.72rem" }}>
                {link}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem" }}>
          <p className="text-zinc-600 uppercase tracking-[0.2em]" style={{ fontSize: "0.6rem" }}>© 2026 NOVA X — All Rights Reserved</p>
          <p className="text-zinc-700 uppercase tracking-[0.2em]" style={{ fontSize: "0.6rem" }}>Designed For The Future</p>
        </div>

      </div>
    </footer>
  );
}