"use client";

import { useEffect, useState } from "react";

function Particle({ delay, index }: { delay: number; index: number }) {
  const size = Math.random() * 6 + 2;
  const left = Math.random() * 100;
  const duration = Math.random() * 8 + 6;
  const hue = Math.random() * 60 + 200; // blue-purple range

  return (
    <div
      className="absolute rounded-full animate-float opacity-0"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        left: `${left}%`,
        bottom: `-10px`,
        background: `hsl(${hue}, 80%, 65%)`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        boxShadow: `0 0 ${size * 3}px hsl(${hue}, 80%, 65%)`,
      }}
    />
  );
}

function GlowOrb({ index }: { index: number }) {
  const size = Math.random() * 300 + 150;
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const hue = index * 60 + 200;
  const duration = Math.random() * 10 + 15;
  const delay = Math.random() * 5;

  return (
    <div
      className="absolute rounded-full animate-orb-drift blur-3xl opacity-20"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}%`,
        top: `${y}%`,
        background: `radial-gradient(circle, hsl(${hue}, 90%, 60%), transparent)`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function GridLine({ orientation, position, delay }: { orientation: "h" | "v"; position: number; delay: number }) {
  return (
    <div
      className={`absolute animate-grid-pulse ${
        orientation === "h"
          ? "left-0 right-0 h-px"
          : "top-0 bottom-0 w-px"
      }`}
      style={{
        [orientation === "h" ? "top" : "left"]: `${position}%`,
        background: orientation === "h"
          ? "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.15), transparent)"
          : "linear-gradient(180deg, transparent, rgba(139, 92, 246, 0.15), transparent)",
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function HexRing({ index }: { index: number }) {
  const size = 60 + index * 90;
  const delay = index * 0.8;
  
  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-hex-spin"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`,
        animationDuration: `${20 + index * 5}s`,
        animationDirection: index % 2 === 0 ? "normal" : "reverse",
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <polygon
          points="50,2 93,25 93,75 50,98 7,75 7,25"
          fill="none"
          stroke={`rgba(139, 92, 246, ${0.15 - index * 0.02})`}
          strokeWidth="0.5"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}

function Letter({ char, index, total }: { char: string; index: number; total: number }) {
  const delay = index * 0.08;
  
  return (
    <span
      className="inline-block animate-letter-enter relative"
      style={{ animationDelay: `${delay + 0.5}s` }}
    >
      <span className="relative z-10">{char === " " ? "\u00A0" : char}</span>
      <span
        className="absolute inset-0 animate-letter-glow blur-sm opacity-0 z-0"
        style={{ animationDelay: `${delay + 1.5}s` }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    </span>
  );
}

function ScanLine() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute left-0 right-0 h-32 animate-scan-line bg-gradient-to-b from-transparent via-violet-500/5 to-transparent" />
    </div>
  );
}

function DataStream({ side, delay }: { side: "left" | "right"; delay: number }) {
  const chars = "01001110 AGENT INIT 10110101 HELLO 01010011 READY 11001010";

  return (
    <div
      className={`absolute top-0 bottom-0 ${side === "left" ? "left-8" : "right-8"} w-px overflow-hidden opacity-0 animate-fade-in-slow`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="animate-scroll-data text-[8px] font-mono text-violet-500/30 whitespace-nowrap writing-mode-vertical">
        {chars.split("").map((c, i) => (
          <div key={i} className="leading-tight">{c}</div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const title = "Hello Agents!";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const particles = Array.from({ length: 50 }, (_, i) => ({
    delay: Math.random() * 10,
    index: i,
  }));

  const gridLines = [
    ...Array.from({ length: 8 }, (_, i) => ({
      orientation: "h" as const,
      position: (i + 1) * 12.5,
      delay: i * 0.3,
    })),
    ...Array.from({ length: 8 }, (_, i) => ({
      orientation: "v" as const,
      position: (i + 1) * 12.5,
      delay: i * 0.3 + 0.15,
    })),
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-950 flex items-center justify-center">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animate-gradient-shift bg-gradient-to-br from-gray-950 via-violet-950/30 to-gray-950 bg-[length:400%_400%]" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 overflow-hidden">
        {gridLines.map((line, i) => (
          <GridLine key={i} {...line} />
        ))}
      </div>

      {/* Glow orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 5 }, (_, i) => (
          <GlowOrb key={i} index={i} />
        ))}
      </div>

      {/* Hex rings */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 6 }, (_, i) => (
          <HexRing key={i} index={i} />
        ))}
      </div>

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <Particle key={p.index} {...p} />
        ))}
      </div>

      {/* Scan line */}
      <ScanLine />

      {/* Data streams */}
      <DataStream side="left" delay={2} />
      <DataStream side="right" delay={3.5} />

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Subtitle above */}
        <p className="text-violet-400/70 text-sm font-mono tracking-[0.5em] uppercase mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s" }}>
          ● system initialized
        </p>

        {/* Main title */}
        <h1 className="text-7xl md:text-9xl font-bold text-white tracking-tight">
          {title.split("").map((char, i) => (
            <Letter key={i} char={char} index={i} total={title.length} />
          ))}
        </h1>

        {/* Animated underline */}
        <div className="mt-6 flex justify-center">
          <div className="h-px w-0 animate-expand-line bg-gradient-to-r from-transparent via-violet-500 to-transparent" style={{ animationDelay: "2s" }} />
        </div>

        {/* Subtitle below */}
        <p className="mt-8 text-lg text-gray-400 font-light animate-fade-in-up opacity-0 max-w-md mx-auto" style={{ animationDelay: "2.5s" }}>
          The future of autonomous computing starts here.
        </p>

        {/* Animated dots */}
        <div className="mt-12 flex justify-center gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "3s" }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-violet-500 animate-pulse-dot"
              style={{ animationDelay: `${3.2 + i * 0.2}s` }}
            />
          ))}
        </div>

        {/* Bottom tag */}
        <div className="mt-16 animate-fade-in-up opacity-0" style={{ animationDelay: "3.5s" }}>
          <span className="text-xs font-mono text-violet-500/40 border border-violet-500/20 px-4 py-2 rounded-full">
            BERKELEY COMPUTE • AGENT FRAMEWORK v1.0
          </span>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 animate-fade-in opacity-0" style={{ animationDelay: "1s" }}>
        <div className="w-12 h-12 border-l border-t border-violet-500/30" />
      </div>
      <div className="absolute top-6 right-6 animate-fade-in opacity-0" style={{ animationDelay: "1.2s" }}>
        <div className="w-12 h-12 border-r border-t border-violet-500/30" />
      </div>
      <div className="absolute bottom-6 left-6 animate-fade-in opacity-0" style={{ animationDelay: "1.4s" }}>
        <div className="w-12 h-12 border-l border-b border-violet-500/30" />
      </div>
      <div className="absolute bottom-6 right-6 animate-fade-in opacity-0" style={{ animationDelay: "1.6s" }}>
        <div className="w-12 h-12 border-r border-b border-violet-500/30" />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
    </main>
  );
}
