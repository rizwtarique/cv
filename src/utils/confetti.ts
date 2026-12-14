const ROMANTIC_PALETTE = [
  "#E58EA6", // blush rose
  "#C95B7A", // berry rose
  "#D9B6E4", // soft lavender
  "#E3B96A", // champagne gold
  "#FBE3EA", // pearl blush
  "#FFF7F0", // warm cream
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
  shape: "circle" | "ribbon" | "heart";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function drawMiniHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.3);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.6, 0, s * 1.4);
  ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.4, 0, s * 0.3);
  ctx.closePath();
  ctx.fill();
}

function runCanvasParticles(particles: Particle[], gravity: number) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "90";
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  let rafId = 0;
  const step = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = 0;

    for (const p of particles) {
      if (p.alpha <= 0.02) continue;
      alive += 1;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += gravity;
      p.vx *= 0.99;
      p.rotation += p.vr;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "heart") {
        drawMiniHeart(ctx, p.size);
      } else if (p.shape === "ribbon") {
        ctx.fillRect(-p.size * 0.6, -p.size * 0.3, p.size * 1.2, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (alive > 0) {
      rafId = requestAnimationFrame(step);
    } else {
      cancelAnimationFrame(rafId);
      canvas.remove();
    }
  };

  rafId = requestAnimationFrame(step);
}

/**
 * Launches a soft blush-and-gold celebratory confetti shower.
 */
export function launchConfettiBurst() {
  if (typeof window === "undefined" || prefersReducedMotion()) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const count = w < 640 ? 55 : 90;
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const fromLeft = i % 2 === 0;
    particles.push({
      x: fromLeft ? w * 0.15 : w * 0.85,
      y: h * 0.45,
      vx: (fromLeft ? 1 : -1) * (2 + Math.random() * 6.5) + (Math.random() - 0.5) * 3,
      vy: -(5 + Math.random() * 7),
      size: 6 + Math.random() * 6,
      color: ROMANTIC_PALETTE[i % ROMANTIC_PALETTE.length],
      alpha: 1,
      decay: 0.008 + Math.random() * 0.006,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      shape: i % 4 === 0 ? "heart" : i % 2 === 0 ? "ribbon" : "circle",
    });
  }

  runCanvasParticles(particles, 0.19);
}

/**
 * Launches multi-bloom birthday fireworks when all cake candles are blown out!
 */
export function launchBirthdayFireworks() {
  if (typeof window === "undefined" || prefersReducedMotion()) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const bursts = [
    { cx: w * 0.28, cy: h * 0.34 },
    { cx: w * 0.72, cy: h * 0.3 },
    { cx: w * 0.5, cy: h * 0.24 },
  ];

  const particles: Particle[] = [];
  for (const burst of bursts) {
    const spokes = w < 640 ? 28 : 42;
    for (let i = 0; i < spokes; i++) {
      const angle = (Math.PI * 2 * i) / spokes + (Math.random() - 0.5) * 0.15;
      const speed = 2.2 + Math.random() * 4.5;
      particles.push({
        x: burst.cx,
        y: burst.cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 5 + Math.random() * 5,
        color: ROMANTIC_PALETTE[i % ROMANTIC_PALETTE.length],
        alpha: 1,
        decay: 0.011 + Math.random() * 0.007,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.15,
        shape: i % 5 === 0 ? "heart" : "circle",
      });
    }
  }

  runCanvasParticles(particles, 0.075);
}

/**
 * Plays a very gentle Web Audio chime chord when opening gifts or blowing out candles.
 */
export function playGentleChime(kind: "open" | "wish") {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = kind === "open" ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 739.99, 880, 1174.66];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.09;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.055, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  } catch {
    // Ignore audio context restrictions cleanly
  }
}
