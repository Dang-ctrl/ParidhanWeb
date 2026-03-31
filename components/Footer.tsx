"use client";
import Logo from "./Logo";
import HorizontalMarquee from "./HorizontalMarquee";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "var(--bg2)", borderTop: "1px solid var(--border2)" }}>
      <HorizontalMarquee
        text="PARIDHAN ✦ SUSTAINABLE ✦ PERFORMANCE ✦ PRECISION ✦ SECTOR 83 ✦ NOIDA ✦ 2024 ✦ "
        speed={30}
        direction="left"
        className="py-4"
        style={{ borderBottom: "1px solid var(--border2)" }}
      />
      <div className="container py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-10">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "15px" }}>
              <Logo size={32} idPrefix="footer" />
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 300, letterSpacing: "0.16em", color: "var(--text)", lineHeight: 1 }}>PARIDHAN</div>
            </div>
            <p style={{ fontSize: "14px", fontFamily: "var(--font-body)", color: "var(--text3)", maxWidth: "340px", lineHeight: 1.7, fontWeight: 300 }}>
              Transforming eco-conscious materials into high-performance garments for the next generation of brands.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
            {[["Capabilities", "#capabilities"], ["Sustainability", "#sustainability"], ["Products", "#products"], ["Founder", "#founder"], ["Contact", "#contact"]].map(([l, h]) => (
              <a key={l} href={h} style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text3)", textDecoration: "none", transition: "color 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text3)")}
              >{l}</a>
            ))}
          </div>
        </div>
        <div style={{ width: "100%", height: "1px", background: "var(--border2)", marginBottom: "20px" }} />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "0.08em", color: "var(--text3)" }}>© {year} Paridhan Clothing Pvt. Ltd. — Plot No: B-89, Sector 83, Noida (U.P). 201304</span>
          <div style={{ display: "flex", gap: "16px" }}>
            {["GRS Certified", "rPET Materials", "BS-VI Compliant"].map(t => (
              <span key={t} style={{ fontSize: "10px", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", color: "var(--text3)", textTransform: "uppercase" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
