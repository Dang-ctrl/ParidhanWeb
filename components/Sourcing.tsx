"use client";
import { useEffect, useRef, useState } from "react";
import StitchReveal from "./StitchReveal";

const SOURCES = [
  {
    region: "Far East",
    origin: "China · Taiwan · South Korea",
    detail: "High-performance synthetics, technical weaves, and speciality fabrics from manufacturer-mills. Speed-to-market without compromise.",
    materials: ["Recycled polyester", "Nylon blends", "Technical mesh"],
  },
  {
    region: "India",
    origin: "Certified domestic mills",
    detail: "Natural and blended performance fabrics with proximity advantage — shorter lead times, direct oversight, and local supply chain resilience.",
    materials: ["Cotton blends", "Viscose-spandex", "Modal knits"],
  },
];

const CERTS = [
  { name: "GRS", full: "Global Recycled Standard", desc: "Certified recycled content traceability" },
  { name: "rPET", full: "Recycled PET", desc: "Post-consumer plastic to performance fibre" },
  { name: "OCS", full: "Organic Content Standard", desc: "Verified organic sourcing chain" },
];

export default function Sourcing() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section
      id="sourcing"
      className="section"
      ref={ref}
      style={{ background: "var(--bg2)", borderTop: "1px solid var(--border2)", padding: "120px 0" }}
    >
      <div className="container">
        <div style={{ marginBottom: "56px", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)" }}>
          <span className="label gold block mb-4">Material sourcing</span>
          <h2 className="display-md" style={{ color: "var(--text)" }}>
            Dual-region,<br /><em style={{ color: "var(--text3)" }}>certified.</em>
          </h2>
        </div>

        {/* Gradient divider */}
        <div style={{ position: "relative", marginBottom: "52px" }}>
          <StitchReveal delay={200} />
        </div>

        {/* Sources */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-20">
          {SOURCES.map((s, i) => (
            <div key={s.region} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(28px)", transition: `opacity 0.9s ease ${i * 120}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 120}ms` }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "6px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 3.5vw, 42px)", fontWeight: 300, letterSpacing: "-0.02em", color: "var(--text)" }}>{s.region}</span>
                <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text3)", fontFamily: "var(--font-mono)" }}>Origin</span>
              </div>
              <div className="label mb-3" style={{ color: "var(--green)" }}>{s.origin}</div>
              <div style={{ width: "100%", height: "1px", background: "var(--border2)", margin: "16px 0" }} />
              <p style={{ fontSize: "15px", lineHeight: 1.82, color: "var(--text2)", fontWeight: 300, marginBottom: "20px" }}>{s.detail}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {s.materials.map(m => (
                  <span key={m} style={{ fontSize: "11px", padding: "5px 11px", border: "1px solid var(--border)", color: "var(--text2)", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", borderRadius: "1px" }}>{m}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certs */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border2)",
            borderRadius: "4px",
            padding: "40px 44px",
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateY(24px)",
            transition: "opacity 0.9s ease 0.3s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
          }}
        >
          <span className="label block mb-6">Certifications &amp; standards</span>
          <div className="grid md:grid-cols-3 gap-8">
            {CERTS.map(c => (
              <div key={c.name}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 300, letterSpacing: "-0.02em", color: "var(--gold)", marginBottom: "5px" }}>{c.name}</div>
                <div style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text2)", fontFamily: "var(--font-mono)", marginBottom: "7px" }}>{c.full}</div>
                <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--text3)", fontWeight: 300 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
