import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Gift, Sparkles } from "lucide-react";
import { personalizeText, siteConfig, type LoveCoupon } from "../config";
import { calculateScratchRatio } from "../utils/games";
import { launchConfettiBurst } from "../utils/confetti";

function ScratchCouponCard({ coupon }: { coupon: LoveCoupon }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 200;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Draw champagne-gold & rose foil layer
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#E5C484");
    gradient.addColorStop(0.5, "#F4DFB3");
    gradient.addColorStop(1, "#D2A75E");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Delicate diagonal shimmer stripes
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1.5;
    for (let x = -height; x < width + height; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.6, height);
      ctx.stroke();
    }

    // Center prompt on foil
    ctx.fillStyle = "#5B3B16";
    ctx.font = "600 14px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Scratch here to reveal", width / 2, height / 2 - 8);
    ctx.font = "400 12px 'DM Sans', sans-serif";
    ctx.fillStyle = "#765227";
    ctx.fillText("Your birthday coupon", width / 2, height / 2 + 14);
  }, [isRevealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    if (calculateScratchRatio(imgData) >= 0.4) {
      setIsRevealed(true);
      launchConfettiBurst();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="flex flex-col rounded-3xl border border-[#D9A7B8]/40 bg-white/90 p-3 shadow-sm"
    >
      <div
        ref={containerRef}
        className="relative min-h-[196px] w-full overflow-hidden rounded-2xl border border-dashed border-[#C89B54]/60 bg-gradient-to-br from-[#FFFDF9] via-[#FDF2F6] to-[#F5EFFB] p-6"
      >
        {/* Underlying Reward Content */}
        <div className="flex h-full flex-col justify-between text-left">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium tracking-wider text-[#C89B54] uppercase">
              {coupon.code}
            </span>
            {isRevealed ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#51845B]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Unlocked</span>
              </span>
            ) : (
              <Gift className="h-4 w-4 text-[#C95B7A]" aria-hidden="true" />
            )}
          </div>

          <div className="my-3">
            <h3 className="font-serif text-2xl font-semibold text-[#3D2430]">
              {personalizeText(coupon.title)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6E4F5D]">
              {personalizeText(coupon.subtitle)}
            </p>
          </div>

          <p className="text-xs text-[#8A6775]">{personalizeText(coupon.validNote)}</p>
        </div>

        {/* Gold Foil Scratch Canvas */}
        {!isRevealed && (
          <canvas
            ref={canvasRef}
            data-testid={`scratch-canvas-${coupon.id}`}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
            }}
            className="absolute inset-0 h-full w-full cursor-crosshair touch-none rounded-2xl"
          />
        )}
      </div>

      {/* Accessible tap-to-reveal bar */}
      <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
        <span className="text-xs text-[#8A6775]">
          {isRevealed ? "Ready to redeem anytime" : "Drag across gold foil"}
        </span>
        {!isRevealed && (
          <button
            type="button"
            onClick={() => {
              setIsRevealed(true);
              launchConfettiBurst();
            }}
            aria-label={`Reveal coupon: ${personalizeText(coupon.title)}`}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-[#C95B7A] transition-colors hover:bg-[#FDEEF3]"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Tap to Reveal</span>
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function LoveCouponsSection() {
  return (
    <section id="coupons" className="px-4 py-16 pb-24 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            Just For You
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
            {personalizeText(siteConfig.coupons.heading)}
          </h2>
          <p className="mt-2 text-sm text-[#745462] sm:text-base">
            {personalizeText(siteConfig.coupons.subheading)}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {siteConfig.coupons.coupons.map((coupon) => (
            <ScratchCouponCard key={coupon.id} coupon={coupon} />
          ))}
        </div>
      </div>
    </section>
  );
}
