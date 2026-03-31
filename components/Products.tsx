"use client";
import { useEffect, useRef, useState } from "react";
import HorizontalMarquee from "./HorizontalMarquee";
import Logo from "./Logo";

const CATS = [
  {
    id: "sportswear",
    label: "Sportswear",
    headline: "Built for\nperformance.",
    desc: "Technical activewear engineered for athletes. Moisture management, compression support, and four-way stretch — manufactured with precision at speed.",
    specs: ["4-way stretch", "Moisture-wicking", "Quick-dry", "Anti-odour"],
    fabrics: "rPET mesh · Recycled polyester · Nylon-spandex",
    accent: "var(--brand-pink)",
    gridBg: "rgba(233,78,119,0.06)",
    image: "/images/products-sportswear.png",
  },
  {
    id: "athleisure",
    label: "Athleisure / Streetwear",
    headline: "Movement\nmeets culture.",
    desc: "The crossover between performance and lifestyle. Premium finishes, elevated construction, and a fit that transitions from training to street.",
    specs: ["French terry", "Drop-shoulder", "Brushed interior", "Garment dye"],
    fabrics: "Cotton-modal · Recycled fleece · Bamboo blends",
    accent: "var(--brand-cyan)",
    gridBg: "rgba(77,184,233,0.06)",
    image: "/images/products-athleisure.png",
  },
  {
    id: "tights",
    label: "Tights",
    headline: "Second-skin\nprecision.",
    desc: "High-compression tights with flatlock seaming and targeted support zones. Every millimetre engineered for alignment and recovery.",
    specs: ["High-waist", "Compression zones", "Flatlock seams", "UPF 50+"],
    fabrics: "Nylon-spandex · rPET lycra · Matte finish",
    accent: "var(--brand-purple)",
    gridBg: "rgba(142,124,195,0.06)",
    image: "/images/products-tights.png",
  },
  {
    id: "wovens",
    label: "Wovens",
    headline: "Structure\nrefined.",
    desc: "From technical outerwear to performance shorts — woven construction with precision cutting and clean finishing for demanding brands.",
    specs: ["Water-repellent", "Packable", "Ripstop", "Bonded seams"],
    fabrics: "Recycled nylon · Taslan · Technical wovens",
    accent: "var(--brand-yellow)",
    gridBg: "rgba(249,200,70,0.06)",
    image: "/images/products-wovens.png",
  },
];

export default function Products() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  const switchTab = (i: number) => {
    if (i === active || animating) return;
    setAnimating(true);
    setTimeout(() => { setActive(i); setAnimating(false); }, 320);
  };

  const cat = CATS[active];

  return (
    <section
      id="products"
      className="section"
      ref={ref}
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border2)" }}
    >
      {/* Horizontal marquee band */}
      <HorizontalMarquee
        text="SPORTSWEAR ✦ ATHLEISURE ✦ TIGHTS ✦ WOVENS ✦ PERFORMANCE ✦ SUSTAINABILITY ✦ "
        speed={35}
        direction="right"
        className="py-4"
        style={{ borderBottom: "1px solid var(--border2)" }}
      />

      <div className="container py-24">
        {/* Header */}
        <div
          style={{
            marginBottom: "48px",
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateY(24px)",
            transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Logo size={18} idPrefix="prod-mark" />
            <span className="label">Product categories</span>
          </div>
          <h2 className="display-md" style={{ color: "var(--text)" }}>
            What we
            <br />
            <em style={{ color: "var(--text3)" }}>manufacture.</em>
          </h2>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid var(--border2)",
            marginBottom: "52px",
            overflowX: "auto",
            opacity: vis ? 1 : 0,
            transition: "opacity 0.9s ease 0.15s",
          }}
        >
          {CATS.map((c, i) => (
            <button
              key={c.id}
              className="prod-tab"
              style={{
                ...(i === active ? {
                  color: "var(--text)",
                  "::after": { transform: "scaleX(1)" },
                } : {}),
              }}
              onClick={() => switchTab(i)}
              data-active={i === active}
            >
              <style>{`
                button[data-active=true]::after { transform: scaleX(1) !important; }
              `}</style>
              {c.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div
          style={{
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(10px)" : "translateY(0)",
            transition: "opacity 0.32s ease, transform 0.32s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            {/* Copy */}
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(34px, 5vw, 60px)",
                  fontWeight: 300,
                  lineHeight: 1.06,
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                  whiteSpace: "pre-line",
                  marginBottom: "22px",
                }}
              >
                {cat.headline}
              </h3>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.82,
                  color: "var(--text2)",
                  fontWeight: 300,
                  maxWidth: "400px",
                  marginBottom: "28px",
                }}
              >
                {cat.desc}
              </p>
              <div style={{ marginBottom: "8px" }}>
                <span className="label" style={{ color: cat.accent, display: "block", marginBottom: "6px" }}>Common fabrics</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text3)", letterSpacing: "0.04em" }}>{cat.fabrics}</span>
              </div>
            </div>

            {/* Visual + specs */}
            <div>
              {/* Product photo */}
              <div
                style={{
                  aspectRatio: "16/10",
                  marginBottom: "22px",
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "3px",
                  border: "1px solid var(--border)",
                  transition: "border-color 0.4s ease",
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                    transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                  }}
                />
                {/* Scrim */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)" }} />
                {/* Corner marks */}
                {[
                  { top: "12px", left: "12px", borderTopWidth: "1px", borderLeftWidth: "1px", borderBottomWidth: 0, borderRightWidth: 0 },
                  { top: "12px", right: "12px", borderTopWidth: "1px", borderRightWidth: "1px", borderBottomWidth: 0, borderLeftWidth: 0 },
                  { bottom: "12px", left: "12px", borderBottomWidth: "1px", borderLeftWidth: "1px", borderTopWidth: 0, borderRightWidth: 0 },
                  { bottom: "12px", right: "12px", borderBottomWidth: "1px", borderRightWidth: "1px", borderTopWidth: 0, borderLeftWidth: 0 },
                ].map((pos, ci) => (
                  <div
                    key={ci}
                    style={{
                      position: "absolute",
                      width: "14px",
                      height: "14px",
                      borderStyle: "solid",
                      borderColor: cat.accent,
                      opacity: 0.6,
                      transition: "border-color 0.5s",
                      ...pos,
                    }}
                  />
                ))}
                {/* Label */}
                <div style={{
                  position: "absolute", bottom: "14px", left: "16px",
                  fontFamily: "var(--font-mono)", fontSize: "10px",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  color: cat.accent, opacity: 0.9,
                }}>
                  {cat.label.split(" / ")[0]}
                </div>
              </div>

              {/* Specs */}
              <div>
                <span className="label block mb-3" style={{ color: "var(--text3)" }}>Key specifications</span>
                <div className="grid grid-cols-2 gap-2">
                  {cat.specs.map((s) => (
                    <div
                      key={s}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 12px",
                        background: "var(--surface)",
                        border: "1px solid var(--border2)",
                        borderRadius: "2px",
                        transition: "border-color 0.3s",
                      }}
                    >
                      <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: cat.accent, flexShrink: 0 }} />
                      <span style={{ fontSize: "11px", color: "var(--text2)", fontFamily: "var(--font-mono)", letterSpacing: "0.06em" }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
