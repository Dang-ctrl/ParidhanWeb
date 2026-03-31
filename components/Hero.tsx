"use client";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeContext";
import Logo from "./Logo";

const TOTAL_FRAMES = 192;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function generateFrameUrl(i: number) {
  return `/frames/frame_${String(i + 1).padStart(4, "0")}.png`;
}

export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const progressRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [imagesAvail, setImagesAvail] = useState(false);
  const [ready, setReady] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  // Load frames
  useEffect(() => {
    let loaded = 0;
    const imgs = new Array(TOTAL_FRAMES);
    framesRef.current = imgs;

    const test = new Image();
    test.onload = () => {
      setImagesAvail(true);
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const img = new Image();
        img.onload = img.onerror = () => { loaded++; if (loaded === TOTAL_FRAMES) setReady(true); };
        img.src = generateFrameUrl(i);
        imgs[i] = img;
      }
    };
    test.onerror = () => { setImagesAvail(false); setReady(true); };
    test.src = generateFrameUrl(0);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d")!;

    const draw = (frameIdx: number, progress: number) => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      canvas.width = w; canvas.height = h;
      const i = Math.min(Math.max(Math.floor(frameIdx), 0), TOTAL_FRAMES - 1);

      if (imagesAvail && framesRef.current[i]?.complete && framesRef.current[i]?.naturalWidth) {
        const img = framesRef.current[i];
        // Frames are portrait (720×1280) — scale by height so full frame is visible, center horizontally
        const scale = (h / img.naturalHeight) * 1.43;
        const px = (w - img.naturalWidth * scale) / 2;
        const py = -80 - progress * 30;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, px, py, img.naturalWidth * scale, img.naturalHeight * scale);
        // Dark vignette
        const isDarkMode = document.documentElement.getAttribute("data-theme") !== "light";
        ctx.fillStyle = isDarkMode ? `rgba(8,8,9,${0.25 + progress * 0.2})` : `rgba(242,239,233,${0.12 + progress * 0.12})`;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Procedural fabric canvas
        const p = frameIdx / TOTAL_FRAMES;
        const isDarkMode = document.documentElement.getAttribute("data-theme") !== "light";

        if (isDarkMode) {
          const g = ctx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, `hsl(${145 + p * 18}, ${10 + p * 8}%, ${3 + p * 5}%)`);
          g.addColorStop(0.5, `hsl(${160 + p * 10}, ${6 + p * 6}%, ${5 + p * 4}%)`);
          g.addColorStop(1, `hsl(${135 + p * 20}, ${12 + p * 5}%, ${2 + p * 3}%)`);
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        } else {
          const g = ctx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, `hsl(${42 + p * 8}, ${22 + p * 6}%, ${87 + p * 4}%)`);
          g.addColorStop(0.5, `hsl(${48 + p * 4}, ${18 + p * 5}%, ${84 + p * 3}%)`);
          g.addColorStop(1, `hsl(${36 + p * 12}, ${24 + p * 4}%, ${81 + p * 3}%)`);
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        }

        // Woven texture — horizontal threads
        const threadColor = isDarkMode ? `rgba(78,122,95,${0.03 + p * 0.05})` : `rgba(56,102,74,${0.04 + p * 0.04})`;
        ctx.strokeStyle = threadColor; ctx.lineWidth = 0.5;
        const yOff = (p * 16) % 8;
        for (let y = -yOff; y < h + 8; y += 8) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        // Vertical threads
        ctx.strokeStyle = isDarkMode ? `rgba(78,122,95,${0.015 + p * 0.025})` : `rgba(56,102,74,${0.018 + p * 0.02})`;
        const xOff = (p * 20) % 12;
        for (let x = -xOff; x < w + 12; x += 12) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        // Diagonal shimmer threads
        ctx.strokeStyle = isDarkMode ? `rgba(184,137,74,${0.02 + p * 0.04})` : `rgba(154,110,48,${0.025 + p * 0.03})`;
        ctx.lineWidth = 0.3;
        for (let x = -w; x < w * 2; x += 40) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
        }
      }
    };

    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const totalH = wrap.offsetHeight - window.innerHeight;
      const raw = Math.max(0, Math.min(1, -rect.top / totalH));
      const eased = easeInOutCubic(raw);
      const frame = eased * (TOTAL_FRAMES - 1);
      frameRef.current = frame;
      progressRef.current = raw;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        draw(frame, raw);
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${raw * 100}%`;
        }
      });
    };

    draw(0, 0);
    const ro = new ResizeObserver(() => draw(frameRef.current, progressRef.current));
    ro.observe(canvas);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [ready, imagesAvail]);

  // Redraw on theme change
  useEffect(() => {
    window.dispatchEvent(new Event("scroll"));
  }, [isDark]);

  return (
    <section className="hero-wrap" ref={wrapRef}>
      <div className="hero-sticky">
        <canvas ref={canvasRef} className="hero-canvas no-transition" />
        <div className="hero-overlay no-transition" />
        
        {/* Brand Aura */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30 no-transition">
          <div style={{
            position: 'absolute', top: '5%', left: '10%', width: '45%', height: '45%',
            background: 'radial-gradient(circle, var(--brand-pink) 0%, transparent 70%)',
            filter: 'blur(120px)',
          }} />
          <div style={{
            position: 'absolute', bottom: '15%', right: '5%', width: '40%', height: '40%',
            background: 'radial-gradient(circle, var(--brand-cyan) 0%, transparent 70%)',
            filter: 'blur(120px)',
          }} />
          <div style={{
            position: 'absolute', top: '40%', right: '20%', width: '30%', height: '30%',
            background: 'radial-gradient(circle, var(--brand-purple) 0%, transparent 70%)',
            filter: 'blur(80px)',
            opacity: 0.5
          }} />
        </div>

        <div className="hero-bottom no-transition" />

        {/* Hero Content */}
        <div className="hero-content">
          <div className="container w-full mx-auto">
            <div
              style={{
                marginBottom: "32px",
                opacity: 0,
                animation: "fade-up 1.2s cubic-bezier(0.16,1,0.3,1) 0.1s forwards",
              }}
            >
              <Logo size={40} idPrefix="hero" />
            </div>

            {/* Eyebrow */}
            <div
              className="flex items-center gap-4 mb-8"
              style={{
                opacity: 0,
                animation: "fade-in 1s ease 0.4s forwards",
              }}
            >
              <span className="label">Est. 2024</span>
              <span style={{ width: "32px", height: "1px", background: "var(--green)", opacity: 0.5 }} />
              <span className="label" style={{ color: "var(--text3)" }}>Noida (U.P)</span>
            </div>

            {/* Main title */}
            <h1
              className="display-xl mb-6"
              style={{
                color: "var(--text)",
                opacity: 0,
                animation: "fade-up 1.2s cubic-bezier(0.16,1,0.3,1) 0.2s forwards",
              }}
            >
              Paridhan
              <br />
              <em
                style={{
                  color: "var(--text3)",
                  fontStyle: "italic",
                  display: "block",
                  fontSize: "0.95em",
                }}
              >
                Clothing
              </em>
            </h1>

            {/* Sub */}
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.8,
                color: "var(--text2)",
                fontWeight: 300,
                maxWidth: "440px",
                opacity: 0,
                animation: "fade-up 1.2s cubic-bezier(0.16,1,0.3,1) 0.45s forwards",
              }}
            >
              Transforming eco-conscious materials into high-performance garments for the next generation of brands.
            </p>

            {/* Scroll indicator */}
            <div
              className="flex items-center gap-3 mt-12"
              style={{ opacity: 0, animation: "fade-in 1s ease 1.2s forwards" }}
            >
              <div className="scroll-line" />
              <span className="label" style={{ color: "var(--text3)" }}>Scroll</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div
          ref={progressBarRef}
          className="hero-progress-bar no-transition"
          style={{ width: "0%" }}
        />
      </div>
    </section>
  );
}
