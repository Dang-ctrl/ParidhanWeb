"use client";
import { useEffect, useRef, useState } from "react";
import CurvedMarquee from "./CurvedMarquee";
import Logo from "./Logo";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", brand: "", email: "", message: "" });

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={ref}
      className="section"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border2)", overflow: "hidden" }}
    >
      {/* Curved marquee accent */}
      <div style={{ position: "absolute", right: "-120px", top: "50%", transform: "translateY(-50%)", opacity: 0.2, pointerEvents: "none" }}>
        <CurvedMarquee radius={180} speed={28} fontSize={9} color="var(--green)" />
      </div>

      <div className="container py-28" style={{ position: "relative" }}>
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">

          {/* Info col */}
          <div>
            <div className="flex items-center gap-3 mb-4" style={{ opacity: vis ? 1 : 0, transition: "opacity 0.8s ease" }}>
              <Logo size={18} idPrefix="cont-mark" />
              <span className="label">Get in touch</span>
            </div>
            <h2
              className="display-md"
              style={{
                color: "var(--text)",
                marginBottom: "28px",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(24px)",
                transition: "opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              Let's build
              <br />
              <em style={{ color: "var(--text3)" }}>together.</em>
            </h2>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.82,
                color: "var(--text2)",
                fontWeight: 300,
                maxWidth: "320px",
                marginBottom: "44px",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.1s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s",
              }}
            >
              Whether you're launching a new performance label or scaling an existing one, we'd love to understand what you're building.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s",
              }}
            >
              {[
                { label: "Location", val: "Plot No: B-89, Sector 83, Noida (U.P). 201304" },
                { label: "Phone", val: "+91 99108 99244", href: "tel:+919910899244" },
                { label: "Email", val: "vivek@paridhanclothing.com", href: "mailto:vivek@paridhanclothing.com" },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                  <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--text3)", fontFamily: "var(--font-mono)", flexShrink: 0, width: "62px" }}>{item.label}</span>
                  {item.href
                    ? <a href={item.href} style={{ fontSize: "14px", color: "var(--text2)", fontWeight: 300, textDecoration: "none", transition: "color 0.3s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--green)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--text2)")}
                      >{item.val}</a>
                    : <span style={{ fontSize: "14px", color: "var(--text2)", fontWeight: 300 }}>{item.val}</span>
                  }
                </div>
              ))}
            </div>
            <div style={{ marginTop: "44px", width: "1px", height: "64px", background: "linear-gradient(to bottom, var(--green), transparent)", opacity: 0.45 }} />
          </div>

          {/* Form col */}
          <div
            style={{
              opacity: vis ? 1 : 0,
              transform: vis ? "none" : "translateY(28px)",
              transition: "opacity 0.9s ease 0.3s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
            }}
          >
            {submitted ? (
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "64px 0" }}>
                <div style={{ width: "48px", height: "48px", border: "1px solid var(--green)", color: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "20px", borderRadius: "2px" }}>✓</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 300, color: "var(--text)", marginBottom: "10px" }}>Message received.</h3>
                <p style={{ fontSize: "15px", color: "var(--text2)", fontWeight: 300 }}>We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div className="grid grid-cols-2 gap-3">
                  {(["name", "brand"] as const).map(f => (
                    <div key={f}>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--text3)", fontFamily: "var(--font-mono)", marginBottom: "7px" }}>{f === "name" ? "Your name" : "Brand name"}</label>
                      <input type="text" required placeholder={f === "name" ? "Full name" : "Your brand"} className="form-field" value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--text3)", fontFamily: "var(--font-mono)", marginBottom: "7px" }}>Email address</label>
                  <input type="email" required placeholder="you@yourbrand.com" className="form-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--text3)", fontFamily: "var(--font-mono)", marginBottom: "7px" }}>Tell us about your project</label>
                  <textarea required rows={5} placeholder="Category, volumes, timeline, requirements..." className="form-field" style={{ resize: "none" }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "4px", justifyContent: "center" }}>Send enquiry</button>
                <p style={{ fontSize: "12px", textAlign: "center", color: "var(--text3)", fontWeight: 300 }}>We respond to all enquiries within 24 hours.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
