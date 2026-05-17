"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CurvedDivider({
  from = "bg-ink",
  to = "white",
  variant = "wave",
  flip = false,
  light = false,
  height = "h-28 sm:h-32"
}: {
  from?: string;
  to?: "white" | "ink" | "soft" | "deep";
  variant?: "wave" | "scallop" | "zigzag" | "blob";
  flip?: boolean;
  light?: boolean;
  height?: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pathRef.current || !glowRef.current) return;
    const shapes = dividerShapes[variant];
    const ctx = gsap.context(() => {
      gsap.to(pathRef.current, {
        attr: { d: shapes[1] },
        duration: variant === "zigzag" ? 2.8 : 4.4,
        repeat: -1,
        yoyo: true,
        ease: variant === "zigzag" ? "power1.inOut" : "sine.inOut"
      });
      gsap.to(glowRef.current, {
        xPercent: 145,
        duration: 5.2,
        repeat: -1,
        ease: "power2.inOut"
      });
    });
    return () => ctx.revert();
  }, [variant]);

  return (
    <div className={`relative -my-px ${height} overflow-hidden ${from} ${flip ? "rotate-180" : ""}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(124,58,237,0.10),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.20),transparent_26%)]" />
      <div ref={glowRef} className="absolute left-[-38%] top-8 h-12 w-1/3 rounded-full bg-gradient-to-r from-transparent via-violet/40 to-transparent blur-xl" />
      <svg className={`absolute bottom-[-1px] h-full w-full ${targetColorClass[to]}`} viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
        <path
          ref={pathRef}
          fill="currentColor"
          d={dividerShapes[variant][0]}
        />
      </svg>
      <svg className="absolute bottom-6 h-14 w-full opacity-70" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="none"
          stroke={light ? "rgba(255,255,255,.30)" : "rgba(124,58,237,.24)"}
          strokeWidth="2"
          d={accentLines[variant]}
        />
      </svg>
    </div>
  );
}

const dividerShapes = {
  wave: [
    "M0,96 C190,18 330,18 520,76 C710,134 870,132 1040,74 C1210,16 1330,38 1440,88 L1440,180 L0,180 Z",
    "M0,74 C170,122 330,138 540,74 C760,6 930,30 1110,88 C1260,136 1360,118 1440,72 L1440,180 L0,180 Z"
  ],
  scallop: [
    "M0,74 C60,124 120,124 180,74 C240,24 300,24 360,74 C420,124 480,124 540,74 C600,24 660,24 720,74 C780,124 840,124 900,74 C960,24 1020,24 1080,74 C1140,124 1200,124 1260,74 C1320,24 1380,24 1440,74 L1440,180 L0,180 Z",
    "M0,82 C60,116 120,116 180,82 C240,48 300,48 360,82 C420,116 480,116 540,82 C600,48 660,48 720,82 C780,116 840,116 900,82 C960,48 1020,48 1080,82 C1140,116 1200,116 1260,82 C1320,48 1380,48 1440,82 L1440,180 L0,180 Z"
  ],
  zigzag: [
    "M0,94 L120,54 L240,100 L360,60 L480,104 L600,64 L720,110 L840,58 L960,102 L1080,62 L1200,106 L1320,66 L1440,100 L1440,180 L0,180 Z",
    "M0,80 L120,112 L240,72 L360,108 L480,70 L600,104 L720,68 L840,108 L960,74 L1080,112 L1200,78 L1320,110 L1440,82 L1440,180 L0,180 Z"
  ],
  blob: [
    "M0,110 C118,40 236,70 340,52 C474,30 552,112 694,82 C842,50 946,4 1096,56 C1230,104 1330,74 1440,116 L1440,180 L0,180 Z",
    "M0,94 C124,132 240,42 376,72 C508,102 598,24 742,58 C886,92 984,128 1136,76 C1272,30 1360,78 1440,98 L1440,180 L0,180 Z"
  ]
};

const accentLines = {
  wave: "M0,82 C190,20 340,26 520,70 C730,122 870,120 1040,66 C1210,12 1330,34 1440,82",
  scallop:
    "M0,58 C60,96 120,96 180,58 C240,20 300,20 360,58 C420,96 480,96 540,58 C600,20 660,20 720,58 C780,96 840,96 900,58 C960,20 1020,20 1080,58 C1140,96 1200,96 1260,58 C1320,20 1380,20 1440,58",
  zigzag: "M0,70 L120,38 L240,78 L360,42 L480,82 L600,46 L720,84 L840,40 L960,80 L1080,44 L1200,82 L1320,48 L1440,78",
  blob: "M0,78 C130,30 240,78 368,54 C520,24 600,92 752,58 C910,22 1012,112 1160,72 C1288,38 1360,62 1440,88"
};

const targetColorClass = {
  white: "text-white",
  ink: "text-ink",
  soft: "text-[#fbf8ff]",
  deep: "text-[#070b1d]"
};
