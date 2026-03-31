"use client";
import { useEffect, useRef, useState } from "react";
import ThreadCanvas from "./ThreadCanvas";
import CuttingPath from "./CuttingPath";
import Logo from "./Logo";

const STORIES = [
  {
    index: "01",
    tag: "Material",
    accent: "var(--green)",
    accentGlow: "var(--green-s)",
    title: "Recycled fabric,\nrefined.",
    body: "We source rPET and GRS-certified blended fabrics. Every thread carries the story of what it was — and the promise of what it becomes. Performance without extraction.",
    detail: "rPET from post-consumer PET bottles · GRS certified · recycled polyester blends",
    bg: "var(--bg)",
    image: "/images/sustainability-01.png",
  },
  {
    index: "02",
    tag: "Energy",
    accent: "var(--gold)",
    accentGlow: "var(--gold-s)",
    title: "BLDC machinery —\nquieter power.",
    body: "Brushless DC motors consume 30–40% less energy than conventional alternatives. We retrofitted our entire production floor, reducing our footprint without slowing a single stitch.",
    detail: "BLDC motors across all 4 sewing lines · 30–40% energy reduction · quieter floor",
    bg: "var(--bg2)",
    image: "/images/sustainability-02.png",
  },
  {
    index: "03",
    tag: "Intelligence",
    accent: "#7A96B8",
    accentGlow: "rgba(122,150,184,0.07)",
    title: "AI cutting —\nzero waste by design.",
    body: "Our AI-based marker making optimises fabric utilisation in real time, reducing cutting waste to near zero. The algorithm finds efficiency the human eye misses.",
    detail: "AI nesting algorithms · real-time optimisation · continuous improvement per run",
    bg: "var(--bg)",
    image: "/images/sustainability-03.png",
  },
];

function StoryBlock({ story, index }: { story: typeof STORIES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.18 }
    );
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="section"
      style={{
        background: story.bg,
        borderTop: "1px solid var(--border2)",
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Thread canvas background */}
      <ThreadCanvas opacity={0.08} color={story.accent.startsWith("var") ? undefined : story.accent} />

      {/* Ghost index */}
      <div
        aria-hidden
        className="story-number"
        style={{
          position: "absolute",
          top: "50%",
          [isEven ? "right" : "left"]: "-2%",
          transform: "translateY(-50%)",
          opacity: 0.03,
          userSelect: "none",
        }}
      >
        {story.index}
      </div>

      <div className="container">
        <div
          className="grid md:grid-cols-2 gap-16 md:gap-24 items-center"
          style={{ direction: isEven ? "ltr" : "rtl" } as React.CSSProperties}
        >
          {/* Text */}
          <div style={{ direction: "ltr" }}>
            {/* Tag */}
            <div
              className="flex items-center gap-3 mb-8"
              style={{
                opacity: vis ? 1 : 0,
                transition: "opacity 0.8s ease 0.1s",
              }}
            >
              <span style={{ width: "20px", height: "1px", background: story.accent }} />
              <span
                className="label"
                style={{ color: story.accent }}
              >
                {story.tag}
              </span>
            </div>

            {/* Title */}
            <h3
              className="font-display"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(30px, 4.5vw, 54px)",
                fontWeight: 300,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: "var(--text)",
                whiteSpace: "pre-line",
                marginBottom: "24px",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(28px)",
                transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s",
              }}
            >
              {story.title}
            </h3>

            {/* Body */}
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.85,
                color: "var(--text2)",
                fontWeight: 300,
                maxWidth: "420px",
                marginBottom: "28px",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(20px)",
                transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s",
              }}
            >
              {story.body}
            </p>

            {/* Callout */}
            <div
              style={{
                padding: "16px 20px",
                background: story.accentGlow,
                borderLeft: `2px solid ${story.accent}`,
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(16px)",
                transition: "opacity 0.9s ease 0.35s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.04em",
                  lineHeight: 1.7,
                  color: "var(--text2)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {story.detail}
              </p>
            </div>
          </div>

          {/* Visual */}
          <div
            style={{
              direction: "ltr",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: vis ? 1 : 0,
              transition: "opacity 1s ease 0.2s",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "460px",
                aspectRatio: "4/5",
                position: "relative",
                overflow: "hidden",
                borderRadius: "2px",
                border: "1px solid var(--border)",
                transform: vis ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 1s ease 0.2s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.2s",
              }}
            >
              {/* Photo */}
              <img
                src={story.image}
                alt={story.tag}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              {/* Dark scrim */}
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)` }} />
              {/* Corner accents */}
              <div style={{ position: "absolute", top: "14px", left: "14px", width: "28px", height: "28px", borderTop: `1px solid ${story.accent}`, borderLeft: `1px solid ${story.accent}`, opacity: 0.7 }} />
              <div style={{ position: "absolute", bottom: "14px", right: "14px", width: "28px", height: "28px", borderBottom: `1px solid ${story.accent}`, borderRight: `1px solid ${story.accent}`, opacity: 0.7 }} />
              {/* Index label */}
              <div
                style={{
                  position: "absolute", bottom: "16px", left: "18px",
                  fontFamily: "var(--font-mono)", fontSize: "11px",
                  color: story.accent, letterSpacing: "0.14em",
                }}
              >
                {story.index} / 03
              </div>
              {/* Tag pill */}
              <div
                style={{
                  position: "absolute", top: "16px", right: "16px",
                  fontFamily: "var(--font-mono)", fontSize: "10px",
                  letterSpacing: "0.18em", textTransform: "uppercase",
                  color: story.accent, border: `1px solid ${story.accent}55`,
                  padding: "4px 10px", backdropFilter: "blur(8px)",
                  background: "rgba(0,0,0,0.35)",
                }}
              >
                {story.tag}
              </div>
            </div>
          </div>
        </div>

        {/* Cutting path transition at bottom */}
        <div style={{ marginTop: "64px" }}>
          <CuttingPath color={story.accent.startsWith("var") ? undefined : story.accent} />
        </div>
      </div>
    </div>
  );
}

export default function Sustainability() {
  return (
    <section id="sustainability">
      {/* Intro */}
      <div
        style={{
          padding: "80px 0 0",
          background: "var(--bg)",
          textAlign: "center",
        }}
      >
        <div className="container">
          <div className="flex flex-col items-center mb-5">
            <Logo size={20} idPrefix="sus-mark" style={{ marginBottom: '16px' }} />
            <span className="label">Sustainability story</span>
          </div>
          <h2
            className="display-md"
            style={{ color: "var(--text)", maxWidth: "500px", margin: "0 auto" }}
          >
            Built green,
            <br />
            <em style={{ color: "var(--text3)" }}>from the ground up.</em>
          </h2>
        </div>
      </div>

      {STORIES.map((s, i) => (
        <StoryBlock key={s.index} story={s} index={i} />
      ))}
    </section>
  );
}
