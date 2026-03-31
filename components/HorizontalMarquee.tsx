"use client";
import { useEffect, useRef } from "react";

interface Props {
  text?: string;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
  textClass?: string;
  style?: React.CSSProperties;
}

export default function HorizontalMarquee({
  text = "SUSTAINABLE ✦ PERFORMANCE ✦ PRECISION ✦ INNOVATION ✦ ",
  speed = 40,
  direction = "left",
  className = "",
  textClass = "",
  style,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastRef = useRef<number | null>(null);
  const widthRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const items = track.querySelectorAll<HTMLSpanElement>(".mq-item");
      if (items.length > 0) widthRef.current = items[0].offsetWidth;
    };
    measure();

    const sign = direction === "left" ? -1 : 1;
    const tick = (time: number) => {
      if (lastRef.current !== null) {
        const delta = time - lastRef.current;
        posRef.current += sign * (speed / 1000) * delta;
        if (direction === "left" && posRef.current <= -widthRef.current) {
          posRef.current += widthRef.current;
        }
        if (direction === "right" && posRef.current >= 0) {
          posRef.current -= widthRef.current;
        }
        if (track) track.style.transform = `translateX(${posRef.current}px)`;
      }
      lastRef.current = time;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed, direction]);

  const repeated = Array(6).fill(text);

  return (
    <div
      className={`overflow-hidden whitespace-nowrap ${className}`}
      style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)", ...style }}
    >
      <div ref={trackRef} className="inline-flex" style={{ willChange: "transform" }}>
        {repeated.map((t, i) => (
          <span
            key={i}
            className={`mq-item inline-block ${textClass}`}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.24em",
              color: "var(--green)",
              opacity: 0.65,
              paddingRight: "0",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
