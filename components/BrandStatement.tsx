"use client";
import { useEffect, useRef, useState } from "react";
import ThreadCanvas from "./ThreadCanvas";

export default function BrandStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.2 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  const words = ["Where", "precision", "meets", "purpose."];

  return (
    <section
      ref={ref}
      className="section"
      style={{ background: "var(--bg)", padding: "140px 0", position: "relative" }}
    >
      <ThreadCanvas opacity={0.07} />

      {/* Ambient glow */}
      <div style={{
        position: "absolute", right: "-10%", top: "0%",
        width: "60%", height: "100%",
        background: "radial-gradient(ellipse at right, var(--green-s) 0%, transparent 65%)",
        filter: "blur(60px)", pointerEvents: "none", opacity: 0.8,
      }} />

      <div className="container" style={{ position: "relative" }}>
        <div className="grid md:grid-cols-2 gap-16 md:gap-28 items-center">

          {/* Left — statement */}
          <div>
            <span
              className="block mb-6"
              style={{
                width: "40px", height: "1px", background: "var(--brand-pink)",
                opacity: vis ? 0.6 : 0,
                transition: "opacity 0.8s ease",
              }}
            />
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(44px, 7vw, 88px)",
                fontWeight: 300,
                lineHeight: 1.0,
                letterSpacing: "-0.025em",
                color: "var(--text)",
              }}
            >
              {words.map((word, i) => (
                <span
                  key={word}
                  style={{
                    display: "inline-block",
                    marginRight: "0.22em",
                    opacity: vis ? 1 : 0,
                    transform: vis ? "none" : "translateY(30px)",
                    transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 90}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 90}ms`,
                    color: word === "meets" ? "var(--text3)" : "var(--text)",
                    fontStyle: word === "meets" ? "italic" : "normal",
                  }}
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          {/* Right — manifesto */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.82,
                color: "var(--text2)",
                fontWeight: 300,
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s",
              }}
            >
              We didn't build Paridhan to be another manufacturer. We built it to prove that speed, quality, and sustainability are not trade-offs — they are the same decision.
            </p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.82,
                color: "var(--text3)",
                fontWeight: 300,
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.33s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.33s",
              }}
            >
              From recycled fibres to BLDC machinery, every system we designed is an argument against waste. Your brand deserves manufacturing that reflects your values.
            </p>
            <a
              href="#capabilities"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                color: "var(--brand-cyan)",
                fontSize: "13px",
                letterSpacing: "0.08em",
                textDecoration: "none",
                marginTop: "4px",
                opacity: vis ? 1 : 0,
                transition: "opacity 0.9s ease 0.44s, gap 0.35s cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.gap = "18px"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.gap = "10px"; }}
            >
              <span>See our capabilities</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
