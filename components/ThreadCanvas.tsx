"use client";
import { useEffect, useRef } from "react";

interface Props {
  opacity?: number;
  color?: string;
}

interface Thread {
  x: number; y: number;
  vx: number; vy: number;
  life: number; maxLife: number;
  points: [number, number][];
  hue: number;
}

export default function ThreadCanvas({ opacity = 0.1, color }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const threadsRef = useRef<Thread[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const spawnThread = (): Thread => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4 + 0.1,
      life: 0,
      maxLife: 120 + Math.random() * 180,
      points: [],
      hue: Math.random(),
    });

    // Seed threads
    for (let i = 0; i < 8; i++) {
      const t = spawnThread();
      t.life = Math.floor(Math.random() * t.maxLife);
      threadsRef.current.push(t);
    }

    const tick = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add threads
      if (threadsRef.current.length < 12 && Math.random() < 0.02) {
        threadsRef.current.push(spawnThread());
      }

      for (let i = threadsRef.current.length - 1; i >= 0; i--) {
        const t = threadsRef.current[i];
        t.life++;
        // Drift with curl noise
        t.vx += (Math.random() - 0.5) * 0.05;
        t.vy += (Math.random() - 0.5) * 0.03;
        t.vx *= 0.98;
        t.vy *= 0.98;
        t.x += t.vx;
        t.y += t.vy;
        t.points.push([t.x, t.y]);
        if (t.points.length > 30) t.points.shift();

        if (t.life > t.maxLife || t.points.length < 2) {
          if (t.life > t.maxLife) threadsRef.current.splice(i, 1);
          continue;
        }

        const alpha = Math.min(t.life / 20, 1) * Math.min((t.maxLife - t.life) / 20, 1);
        ctx.beginPath();
        ctx.moveTo(t.points[0][0], t.points[0][1]);
        for (let j = 1; j < t.points.length; j++) {
          ctx.lineTo(t.points[j][0], t.points[j][1]);
        }
        ctx.strokeStyle = color || `rgba(78,122,95,${alpha * 0.8})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [color, opacity]);

  return (
    <canvas
      ref={canvasRef}
      className="thread-canvas no-transition"
      style={{ opacity, position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}
