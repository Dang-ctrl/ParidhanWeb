"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  text?: string;
  speed?: number; // seconds per revolution
  radius?: number;
  fontSize?: number;
  color?: string;
  className?: string;
}

const DEFAULT_TEXT = "SUSTAINABLE ✦ PERFORMANCE ✦ PRECISION ✦ INNOVATION ✦ PARIDHAN ✦ ";

export default function CurvedMarquee({
  text = DEFAULT_TEXT,
  speed = 18,
  radius = 260,
  fontSize = 11,
  color,
  className = "",
}: Props) {
  const groupRef = useRef<SVGGElement>(null);
  const rafRef = useRef<number>(0);
  const angleRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  // Stable ID — generated once, never changes between renders
  const pathIdRef = useRef(`curve-${Math.random().toString(36).slice(2, 7)}`);

  useEffect(() => {
    const degsPerMs = 360 / (speed * 1000);

    const tick = (time: number) => {
      if (lastTimeRef.current !== null) {
        const delta = time - lastTimeRef.current;
        angleRef.current += degsPerMs * delta;
        if (angleRef.current >= 360) angleRef.current -= 360;
      }
      lastTimeRef.current = time;
      if (groupRef.current) {
        groupRef.current.setAttribute("transform", `rotate(${angleRef.current})`);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  const [responsiveRadius, setResponsiveRadius] = useState(radius);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 480) setResponsiveRadius(radius * 0.55);
      else if (w < 768) setResponsiveRadius(radius * 0.85);
      else setResponsiveRadius(radius);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [radius]);

  const cx = 0;
  const cy = 0;
  const r = responsiveRadius;
  const pathD = `M ${cx},${cy - r} A ${r},${r} 0 1 1 ${cx - 0.001},${cy - r}`;
  const pathId = pathIdRef.current;

  // Repeat text to fill circle
  const fullText = text.repeat(4);

  const size = (r + 40) * 2;

  const gradId = `${pathId}-grad`;

  return (
    <div
      className={`curved-marquee-wrap ${className}`}
      aria-hidden="true"
      style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <svg
        className="no-transition"
        width="100%"
        height="100%"
        viewBox={`${cx - r - 40} ${cy - r - 40} ${size} ${size}`}
        style={{ overflow: "visible", userSelect: "none", maxWidth: "600px" }}
      >
        <defs>
          <path id={pathId} d={pathD} />
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-pink)" />
            <stop offset="25%" stopColor="var(--brand-cyan)" />
            <stop offset="50%" stopColor="var(--brand-purple)" />
            <stop offset="75%" stopColor="var(--brand-yellow)" />
            <stop offset="100%" stopColor="var(--brand-pink)" />
          </linearGradient>
        </defs>
        {/* Static decorative ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color || "var(--brand-pink)"}
          strokeWidth="0.5"
          opacity="0.15"
        />

        {/* Central Logo */}
        <image
          href="/frames/Plogo.png"
          x="-35"
          y="-35"
          width="70"
          height="70"
          opacity="1"
        />

        {/* Rotating text */}
        <g ref={groupRef} transform="rotate(0)">
          <text
            style={{
              fontSize: `${fontSize}px`,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.22em",
              fill: `url(#${gradId})`,
              opacity: 0.9,
            }}
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {fullText}
            </textPath>
          </text>
        </g>
      </svg>
    </div>
  );
}
