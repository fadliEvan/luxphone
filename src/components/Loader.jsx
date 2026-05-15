"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const startExit = () => {
      setFadeOut(true);
      setTimeout(() => setVisible(false), 900);
    };

    const timer = setTimeout(startExit, 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes loaderFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0px); }
        }
        @keyframes loaderProgress {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        .loader-wrap {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: #050505;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          transition: opacity 0.9s ease;
        }
        .loader-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }
        .loader-logo {
          position: relative;
          z-index: 1;
          color: white;
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 900;
          letter-spacing: 0.35em;
          animation: loaderFadeUp 0.8s ease both;
        }
        .loader-sub {
          position: relative;
          z-index: 1;
          color: rgba(161,161,170,0.7);
          font-size: 0.65rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          margin-top: 1.2rem;
          animation: loaderFadeUp 0.8s 0.15s ease both;
        }
        .loader-bar-wrap {
          position: relative;
          z-index: 1;
          margin-top: 2rem;
          width: 180px;
          height: 1px;
          background: rgba(255,255,255,0.08);
          border-radius: 999px;
          overflow: hidden;
          animation: loaderFadeUp 0.8s 0.25s ease both;
        }
        .loader-bar {
          height: 100%;
          background: linear-gradient(to right, #8b5cf6, #22d3ee);
          border-radius: 999px;
          transform-origin: left;
          transform: scaleX(0);
          animation: loaderProgress 2.2s 0.4s ease forwards;
        }
      `}</style>

      <div
        className="loader-wrap"
        style={{
          opacity: fadeOut ? 0 : 1,
          pointerEvents: fadeOut ? "none" : "all",
        }}
      >
        <div className="loader-glow" />
        <h1 className="loader-logo">NOVA X</h1>
        <p className="loader-sub">Initializing Future Experience</p>
        <div className="loader-bar-wrap">
          <div className="loader-bar" />
        </div>
      </div>
    </>
  );
}