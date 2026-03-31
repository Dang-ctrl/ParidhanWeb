"use client";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const TIMELINE = [
  { brand: "Adidas", role: "Leadership", desc: "Key leadership roles building deep expertise in performance sportswear supply chains and quality systems.", accent: false },
  { brand: "Puma · Jockey", role: "Manufacturing", desc: "Hands-on manufacturing management across premium apparel — from line efficiency to product development at scale.", accent: false },
  { brand: "Paridhan", role: "Founder", desc: "Founded in 2024 with a singular conviction: the next generation of performance brands deserves a partner that shares their values.", accent: true },
];

export default function Founder() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.12 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section
      id="founder"
      ref={ref}
      className="section"
      style={{ background: "var(--bg2)", borderTop: "1px solid var(--border2)", padding: "120px 0", overflow: "hidden" }}
    >
      {/* Ambient blob */}
      <div style={{
        position: "absolute", left: "-5%", top: "10%",
        width: "45%", height: "80%",
        background: "radial-gradient(ellipse at center, var(--green-s) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none", opacity: 0.7,
      }} />

      <div className="container">
        <div className="flex items-center gap-3 mb-12" style={{ opacity: vis ? 1 : 0, transition: "opacity 0.8s ease" }}>
          <Logo size={18} idPrefix="found-mark" />
          <span className="label">Leadership</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Photo col */}
          <div style={{ opacity: vis ? 1 : 0, transition: "opacity 1s ease 0.1s" }}>
            <div style={{ position: "relative", maxWidth: "380px", aspectRatio: "3/4" }}>
              {/* Founder photo */}
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: "2px",
                  border: "1px solid var(--border)",
                }}
              >
                <img
                  src="/images/founder-vcd.png"
                  alt="Vivek Chandra Dang — Founder"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />
              </div>
              {/* Corner accents */}
              <div style={{ position: "absolute", bottom: 0, left: 0, width: "44px", height: "44px", borderBottom: "1px solid var(--green)", borderLeft: "1px solid var(--green)", opacity: 0.5 }} />
              <div style={{ position: "absolute", top: 0, right: 0, width: "44px", height: "44px", borderTop: "1px solid var(--gold)", borderRight: "1px solid var(--gold)", opacity: 0.5 }} />
            </div>
            <div style={{ marginTop: "28px", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(16px)", transition: "opacity 0.9s ease 0.3s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 300, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "6px" }}>
                Vivek Chandra Dang
              </h3>
              <span className="label" style={{ color: "var(--green)" }}>Founder &amp; Managing Director</span>
            </div>
          </div>

          {/* Story col */}
          <div>
            <blockquote
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(20px, 2.8vw, 30px)",
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: 1.46,
                letterSpacing: "-0.01em",
                color: "var(--text2)",
                marginBottom: "36px",
                opacity: vis ? 1 : 0,
                transition: "opacity 0.9s ease 0.15s",
              }}
            >
              "Sustainability isn't a constraint. It's the sharpest competitive edge a manufacturer can have."
            </blockquote>

            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.82,
                color: "var(--text2)",
                fontWeight: 300,
                marginBottom: "44px",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.25s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s",
              }}
            >
              With over a decade shaping performance apparel supply chains for global brands, Vivek built Paridhan as a deliberate rebuttal to the false choice between speed, quality, and sustainability.
            </p>

            {/* Timeline */}
            <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)", transition: "opacity 0.9s ease 0.35s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s" }}>
              {TIMELINE.map((t, i) => (
                <div
                  key={t.brand}
                  style={{
                    display: "flex",
                    gap: "24px",
                    padding: "20px 0",
                    borderTop: "1px solid var(--border2)",
                    borderBottom: i === TIMELINE.length - 1 ? "1px solid var(--border2)" : "none",
                  }}
                >
                  <div style={{ width: "110px", flexShrink: 0 }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 400, color: t.accent ? "var(--green)" : "var(--text2)", lineHeight: 1.3, marginBottom: "3px" }}>{t.brand}</div>
                    <div style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text3)", fontFamily: "var(--font-mono)" }}>{t.role}</div>
                  </div>
                  <p style={{ fontSize: "15px", lineHeight: 1.68, color: "var(--text3)", fontWeight: 300 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
