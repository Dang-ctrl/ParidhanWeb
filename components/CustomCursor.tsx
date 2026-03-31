"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const onEnter = () => ring.classList.add("hovered");
    const onLeave = () => ring.classList.remove("hovered");

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      const { x, y } = posRef.current;
      if (dot) {
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
      }
      if (ring) {
        ringPosRef.current.x = lerp(ringPosRef.current.x, x, 0.12);
        ringPosRef.current.y = lerp(ringPosRef.current.y, y, 0.12);
        ring.style.left = `${ringPosRef.current.x}px`;
        ring.style.top = `${ringPosRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    // Watch for hover targets
    const addHoverListeners = () => {
      document.querySelectorAll("a,button,.cursor-hover").forEach(el => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    window.addEventListener("mousemove", onMove);
    addHoverListeners();
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot no-transition" style={{ left: -100, top: -100 }} />
      <div ref={ringRef} className="cursor-ring no-transition" style={{ left: -100, top: -100 }} />
    </>
  );
}
