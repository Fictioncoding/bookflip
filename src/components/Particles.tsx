"use client";

import React, { useEffect, useState } from "react";

interface ParticleConfig {
  x: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  maxOpacity: number;
}

function generateParticles(count: number): ParticleConfig[] {
  const particles: ParticleConfig[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * 100,
      size: 1.5 + Math.random() * 3,
      duration: 10 + Math.random() * 15,
      delay: Math.random() * 12,
      drift: -30 + Math.random() * 60,
      maxOpacity: 0.2 + Math.random() * 0.4,
    });
  }
  return particles;
}

export default function Particles() {
  const [particles, setParticles] = useState<ParticleConfig[]>([]);

  useEffect(() => {
    setParticles(generateParticles(30));
  }, []);

  if (particles.length === 0) {
    return <div className="particles-container" aria-hidden="true" />;
  }

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${p.x}%`,
            "--size": `${p.size}px`,
            "--duration": `${p.duration}s`,
            "--delay": `${p.delay}s`,
            "--drift": `${p.drift}px`,
            "--max-opacity": `${p.maxOpacity}`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
