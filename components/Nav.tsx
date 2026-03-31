"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";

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
            display: "flex",
            alignItems: "center",
            fontFamily: "var(--font-display)",
            fontSize: "15px",
            fontWeight: 300,
            letterSpacing: "0.26em",
            color: "var(--text)",
            textDecoration: "none",
            marginRight: "8px",
          }}
        >
          <Logo size={20} idPrefix="nav" style={{ marginRight: '12px' }} />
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

      {/* Mobile nav pill */}
      <div
        className={`md:hidden fixed top-4 left-4 right-4 z-[60] flex items-center justify-between px-5 py-3 transition-all duration-500 glass-dark ${scrolled && !mobileOpen ? "opacity-100 translate-y-0" : mobileOpen ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100"}`}
        style={{ borderRadius: "100px" }}
      >
        <a href="#" className="flex items-center gap-2.5 font-display text-[13px] tracking-[0.2em] uppercase">
          <Logo size={18} idPrefix="nav-m" />
          PARIDHAN
        </a>
        <button
          onClick={() => setMobileOpen(true)}
          className="w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <span className="w-5 h-0.5 bg-text opacity-80" />
          <span className="w-5 h-0.5 bg-text opacity-80" />
        </button>
      </div>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-700 pointer-events-none ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0"}`}
      >
        {/* Glass backdrop */}
        <div className="absolute inset-0 glass-dark backdrop-blur-2xl" />
        
        {/* Brand Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-brand-pink/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-brand-cyan/10 blur-[120px] rounded-full" />

        <div className="relative h-full flex flex-col px-8 pt-24 pb-12">
          {/* Header inside overlay */}
          <div className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-3 font-display tracking-[0.25em] text-sm">
              <Logo size={22} idPrefix="nav-overlay" />
              PARIDHAN
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-border"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <span className="absolute w-5 h-px bg-text rotate-45" />
                <span className="absolute w-5 h-px bg-text -rotate-45" />
              </div>
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-8">
            {LINKS.map(([label, href], i) => (
              <a
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-end gap-4"
              >
                <span className="font-mono text-[10px] text-text3 mb-1.5">0{i + 1}</span>
                <span className="text-4xl font-display tracking-tight group-hover:text-brand-cyan transition-colors">
                  {label}
                </span>
              </a>
            ))}
          </nav>

          {/* Footer inside overlay */}
          <div className="mt-auto pt-10 border-t border-border">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary w-full justify-center py-5 text-sm"
            >
              Start A Project
            </a>
            <div className="flex justify-center gap-8 mt-10">
              {["Instagram", "LinkedIn", "Twitter"].map(s => (
                <span key={s} className="text-[10px] uppercase tracking-[0.2em] text-text3 hover:text-text cursor-pointer transition-colors">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
