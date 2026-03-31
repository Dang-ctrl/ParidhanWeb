"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  className?: string;
  color?: string;
  duration?: number;
}

export default function CuttingPath({ className = "", color, duration = 1600 }: Props) {
  const pathRef = useRef<SVGPathElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [length, setLength] = useState(0);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const l = el.getTotalLength?.() || 600;
    setLength(l);

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRevealed(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      className={`w-full no-transition ${className}`}
      viewBox="0 0 1000 60"
      height="60"
      preserveAspectRatio="none"
      style={{ overflow: "visible" }}
    >
      {/* Garment-inspired cutting line: zigzag path */}
      <path
        ref={pathRef}
        d="M0,30 C80,10 120,50 200,30 C280,10 320,50 400,30 C480,10 520,50 600,30 C680,10 720,50 800,30 C880,10 920,50 1000,30"
        fill="none"
        stroke={color || "var(--gold)"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray={length || 600}
        strokeDashoffset={revealed ? 0 : length || 600}
        opacity={revealed ? 0.45 : 0}
        style={{
          transition: revealed
            ? `stroke-dashoffset ${duration}ms cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease`
            : "none",
        }}
      />
      {/* Scissor marker at the front */}
      {revealed && (
        <g opacity="0.5">
          <circle cx="14" cy="8" r="3" fill="none" stroke={color || "var(--gold)"} strokeWidth="1" />
          <circle cx="14" cy="16" r="3" fill="none" stroke={color || "var(--gold)"} strokeWidth="1" />
          <line x1="16" y1="10" x2="20" y2="14" stroke={color || "var(--gold)"} strokeWidth="1" />
          <line x1="16" y1="14" x2="20" y2="10" stroke={color || "var(--gold)"} strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}
