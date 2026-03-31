"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  className?: string;
  color?: string;
  delay?: number;
}

export default function StitchReveal({ className = "", color, delay = 0 }: Props) {
  const ref = useRef<SVGPathElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setRevealed(true), delay);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <svg
      className={`w-full no-transition ${className}`}
      height="2"
      viewBox="0 0 800 2"
      preserveAspectRatio="none"
      style={{ overflow: "visible" }}
    >
      <path
        ref={ref}
        d="M0,1 L800,1"
        strokeDasharray="8 5"
        strokeDashoffset={revealed ? 0 : 800}
        stroke={color || "var(--green)"}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
        style={{
          transition: revealed
            ? `stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1) ${delay}ms`
            : "none",
        }}
      />
    </svg>
  );
}
