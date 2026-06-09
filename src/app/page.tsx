"use client";

import dynamic from "next/dynamic";
import Particles from "@/components/Particles";

const FlipBook = dynamic(() => import("@/components/FlipBook"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100vh",
        gap: "16px",
      }}
    >
      <div
        style={{
          width: "32px",
          height: "40px",
          border: "2px solid var(--color-gold-dim, #8b7355)",
          borderRadius: "2px",
          position: "relative",
          animation: "loading-book 1.2s ease-in-out infinite",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "2px",
            left: "2px",
            right: "2px",
            bottom: "2px",
            borderLeft: "1px solid rgba(201,169,110,0.3)",
          }}
        />
      </div>
      <span
        className="font-body"
        style={{
          fontSize: "0.85rem",
          color: "rgba(255,255,255,0.4)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}
      >
        Opening the book...
      </span>
    </div>
  ),
});

export default function Home() {
  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background layers */}
      <div className="scene-bg" />
      <Particles />
      <div className="vignette" />

      {/* Book */}
      <FlipBook />
    </main>
  );
}
