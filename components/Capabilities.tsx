"use client";
import { useEffect, useRef, useState } from "react";
import StitchReveal from "./StitchReveal";
import CurvedMarquee from "./CurvedMarquee";
import Logo from "./Logo";

const STATS = [
  { value: 40, suffix: "K", range: "35K–40K", label: "pieces / month", sub: "Peak production capacity" },
  { value: 200, suffix: "+", label: "workforce", sub: "Skilled artisans & technicians" },
  { value: 4, suffix: "", label: "sewing lines", sub: "Parallel production infrastructure" },
  { value: 2024, suffix: "", label: "founded", sub: "Sustainability-first from day one" },
];

function CountUp({ target, suffix, range, triggered, delay }: {
  target: number; suffix: string; range?: string; triggered: boolean; delay: number;
}) {
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!triggered || done) return;
    const timer = setTimeout(() => {
      const dur = 1800;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        setVal(Math.floor(ease * target));
        if (t < 1) requestAnimationFrame(tick);
        else { setVal(target); setDone(true); }
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timer);
  }, [triggered, target, delay, done]);

  if (range && triggered) return <>{range}</>;
  return <>{val.toLocaleString()}{suffix}</>;
}

export default function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTriggered(true); setVisible(true); } },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="capabilities"
      className="section"
      style={{ background: "var(--bg2)", borderTop: "1px solid var(--border2)" }}
    >
      {/* Curved marquee band */}
      <div style={{ borderBottom: "1px solid var(--border2)", overflow: "hidden", height: "clamp(320px, 60vh, 480px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CurvedMarquee radius={200} speed={22} fontSize={10} />
      </div>

      <div className="container py-24" ref={ref}>
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(24px)",
            transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <Logo size={18} idPrefix="cap-mark" />
              <span className="label">By the numbers</span>
            </div>
            <h2
              className="display-md"
              style={{ color: "var(--text)" }}
            >
              Manufacturing
              <br />
              <em style={{ color: "var(--text3)" }}>at scale</em>
            </h2>
          </div>
          <p style={{ fontSize: "14px", lineHeight: 1.8, color: "var(--text2)", fontWeight: 300, maxWidth: "280px" }}>
            Infrastructure built for modern performance brands — fast, flexible, uncompromising.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          {STATS.map((stat, i) => {
            const brandColors = ["var(--brand-pink)", "var(--brand-cyan)", "var(--brand-purple)", "var(--brand-yellow)"];
            const color = brandColors[i % brandColors.length];
            return (
              <div
                key={stat.label}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "none" : "translateY(32px)",
                  transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 100}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 100}ms`,
                }}
              >
                <StitchReveal delay={i * 120} />
                <div style={{ marginTop: "24px", marginBottom: "10px" }}>
                  <span
                    className="stat-value"
                    style={{ color: triggered ? color : "var(--text3)", transition: "color 1s ease" }}
                  >
                    <CountUp target={stat.value} suffix={stat.suffix} range={stat.range} triggered={triggered} delay={i * 150} />
                  </span>
                </div>
                <div className="label mb-2" style={{ color: color, opacity: 0.8 }}>{stat.label}</div>
                <p style={{ fontSize: "12px", color: "var(--text3)", fontWeight: 300, lineHeight: 1.6 }}>{stat.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
