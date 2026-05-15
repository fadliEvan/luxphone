import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NOVA X — Next Generation Smartphone",
  description: "Luxury futuristic smartphone experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${space.variable} ${mono.variable}`}>
      <body style={{ width: "100%", background: "#050505" }}>

        {/* Fixed ambient background */}
        <div style={{ position: "fixed", inset: 0, zIndex: -50, background: "#050505" }}>
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 1000, height: 1000, background: "rgba(139,92,246,0.08)", filter: "blur(220px)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: 0, right: 0, width: 700, height: 700, background: "rgba(0,255,255,0.06)", filter: "blur(220px)", borderRadius: "50%" }} />
        </div>

        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}