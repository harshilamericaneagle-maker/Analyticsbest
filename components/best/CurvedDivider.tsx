"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CurvedDivider({
  from = "bg-ink",
  to = "white",
  flip = false,
  light = false
}: {
  from?: string;
  to?: "white" | "ink" | "soft" | "deep";
  flip?: boolean;
  light?: boolean;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pathRef.current || !glowRef.current) return;
    const shapes = [
      "M0,96 C190,18 330,18 520,76 C710,134 870,132 1040,74 C1210,16 1330,38 1440,88 L1440,180 L0,180 Z",
      "M0,74 C170,122 330,138 540,74 C760,6 930,30 1110,88 C1260,136 1360,118 1440,72 L1440,180 L0,180 Z",
      "M0,94 C160,42 332,4 548,82 C738,150 906,126 1078,66 C1226,14 1350,36 1440,96 L1440,180 L0,180 Z"
    ];
    const ctx = gsap.context(() => {
      gsap.to(pathRef.current, {
        attr: { d: shapes[1] },
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(glowRef.current, {
        xPercent: 145,
        duration: 5.2,
        repeat: -1,
        ease: "power2.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className={`relative h-28 overflow-hidden ${from} ${flip ? "rotate-180" : ""}`}>
      <div ref={glowRef} className="absolute left-[-38%] top-8 h-10 w-1/3 rounded-full bg-gradient-to-r from-transparent via-violet/60 to-transparent blur-xl" />
      <svg className={`absolute bottom-[-1px] h-full w-full ${targetColorClass[to]}`} viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
        <path
          ref={pathRef}
          fill="currentColor"
          d="M0,96 C190,18 330,18 520,76 C710,134 870,132 1040,74 C1210,16 1330,38 1440,88 L1440,180 L0,180 Z"
        />
      </svg>
      <svg className="absolute bottom-7 h-12 w-full opacity-80" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="none"
          stroke={light ? "rgba(255,255,255,.34)" : "rgba(155,92,255,.35)"}
          strokeWidth="2"
          d="M0,82 C190,20 340,26 520,70 C730,122 870,120 1040,66 C1210,12 1330,34 1440,82"
        />
      </svg>
    </div>
  );
}

const targetColorClass = {
  white: "text-white",
  ink: "text-ink",
  soft: "text-[#fbf8ff]",
  deep: "text-[#070b1d]"
};
