import { useEffect, useRef } from "react";

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  kind: "sparkle" | "heart";
}

const PETALS = [
  { left: "6%", size: 14, duration: 15, delay: 0, color: "#F6C8D6" },
  { left: "18%", size: 11, duration: 18, delay: 3, color: "#E9D9F4" },
  { left: "31%", size: 15, duration: 16, delay: 6, color: "#F8D5DF" },
  { left: "46%", size: 12, duration: 20, delay: 1.5, color: "#F3C5D4" },
  { left: "62%", size: 14, duration: 17, delay: 4.5, color: "#E5D2F2" },
  { left: "77%", size: 11, duration: 19, delay: 2, color: "#F9DBE3" },
  { left: "90%", size: 13, duration: 16, delay: 5, color: "#EEDAF6" },
];

/**
 * Ambient romantic atmosphere:
 * - Floating soft petals (CSS-composited, hidden on reduced motion)
 * - Desktop-only custom heart cursor (GPU-composited DOM transform) + on-demand sparkle trail
 * - Touch devices: tapping anywhere spawns little floating blush hearts
 * - Idle-safe: particle canvas rAF automatically stops whenever no particles are active
 */
export function AmbientEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const isDesktopFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (isDesktopFinePointer) {
      document.body.classList.add("custom-heart-cursor");
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let lastTrailTime = 0;
    let rafId: number | null = null;
    const particles: Sparkle[] = [];
    const colors = ["#C95B7A", "#E3B96A", "#D9B6E4", "#F4A6BE"];

    const drawHeart = (x: number, y: number, size: number, fill: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(x, y);
      ctx.fillStyle = fill;
      const s = size * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.45, -s * 1.4, s * 0.6, 0, s * 1.4);
      ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.45, 0, s * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.024;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        if (p.kind === "heart") {
          drawHeart(p.x, p.y, p.size, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.fillStyle = p.color;
          const r = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.quadraticCurveTo(0, 0, 0, r);
          ctx.quadraticCurveTo(0, 0, -r, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r);
          ctx.fill();
          ctx.restore();
        }
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const ensureAnimating = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDesktopFinePointer) return;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "1";
        cursorRef.current.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
      }

      const now = performance.now();
      if (now - lastTrailTime > 36 && particles.length < 36) {
        lastTrailTime = now;
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.7,
          vy: -0.4 - Math.random() * 0.7,
          size: 3 + Math.random() * 3.5,
          alpha: 0.9,
          color: colors[Math.floor(Math.random() * colors.length)],
          kind: Math.random() > 0.72 ? "heart" : "sparkle",
        });
        ensureAnimating();
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const count = e.pointerType === "touch" ? 6 : 4;
      for (let i = 0; i < count; i++) {
        if (particles.length > 60) break;
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 18,
          y: e.clientY + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -1.1 - Math.random() * 1.6,
          size: 6 + Math.random() * 5,
          alpha: 0.95,
          color: i % 2 === 0 ? "#C95B7A" : "#E58EA6",
          kind: "heart",
        });
      }
      ensureAnimating();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-heart-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <>
      {/* Gentle drifting petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            className="animate-petal absolute -top-10 block rounded-tl-full rounded-br-full"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 0.72}px`,
              backgroundColor: petal.color,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Desktop-only custom heart cursor (GPU-composited) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[96] opacity-0 transition-opacity duration-150"
        style={{ willChange: "transform" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#C95B7A">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      {/* On-demand sparkle trail & touch tap hearts */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95]"
      />
    </>
  );
}
