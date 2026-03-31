"use client";
import { useEffect, useState } from "react";

const LINKS = [
  ["Capabilities", "#capabilities"],
  ["Sustainability", "#sustainability"],
  ["Products", "#products"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop pill */}
      <nav
        className={`nav-pill hidden md:flex ${scrolled ? "scrolled" : ""}`}
        style={{ transition: "box-shadow 0.4s" }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "15px",
            fontWeight: 300,
            letterSpacing: "0.26em",
            color: "var(--text)",
            textDecoration: "none",
            marginRight: "8px",
          }}
        >
          PARIDHAN
        </a>

        {/* Separator */}
        <span style={{ width: "1px", height: "16px", background: "var(--border)", flexShrink: 0 }} />

        {/* Links */}
        {LINKS.map(([label, href]) => (
          <a key={label} href={href} className="nav-link">
            {label}
          </a>
        ))}

        {/* Separator */}
        <span style={{ width: "1px", height: "16px", background: "var(--border)", flexShrink: 0 }} />

        {/* CTA */}
        <a
          href="#contact"
          className="btn btn-primary"
          style={{ padding: "8px 18px", fontSize: "10px", borderRadius: "100px" }}
        >
          Work With Us
        </a>
      </nav>

      {/* Mobile nav */}
      <div
        className="md:hidden fixed top-4 left-4 right-4 z-50 flex items-center justify-between px-5 py-3"
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          borderRadius: "100px",
          backdropFilter: "blur(20px)",
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "14px",
            fontWeight: 300,
            letterSpacing: "0.24em",
            color: "var(--text)",
            textDecoration: "none",
          }}
        >
          PARIDHAN
        </a>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: "4px" }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: "block", width: "18px", height: "1px", background: "var(--text)",
                transform: i === 0 && mobileOpen ? "translateY(5px) rotate(45deg)" : i === 2 && mobileOpen ? "translateY(-5px) rotate(-45deg)" : "none",
                opacity: i === 1 && mobileOpen ? 0 : 1,
                transition: "transform 0.3s, opacity 0.3s",
              }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden fixed top-20 left-4 right-4 z-50 px-6 py-6 flex flex-col gap-5"
          style={{
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            backdropFilter: "blur(20px)",
          }}
        >
          {LINKS.map(([label, href]) => (
            <a key={label} href={href} className="nav-link" onClick={() => setMobileOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" style={{ textAlign: "center" }} onClick={() => setMobileOpen(false)}>
            Work With Us
          </a>
        </div>
      )}
    </>
  );
}
