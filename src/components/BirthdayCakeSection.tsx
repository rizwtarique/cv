import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, RotateCcw, Sparkles } from "lucide-react";
import { personalizeText, siteConfig } from "../config";
import { launchBirthdayFireworks, playGentleChime } from "../utils/confetti";

export function BirthdayCakeSection() {
  const totalCandles = siteConfig.cake.candleCount;
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: totalCandles }, () => true)
  );

  const remaining = litCandles.filter(Boolean).length;
  const allBlownOut = remaining === 0;

  const blowOutCandle = (index: number) => {
    if (!litCandles[index]) return;
    const next = [...litCandles];
    next[index] = false;
    setLitCandles(next);

    if (next.every((lit) => !lit)) {
      playGentleChime("wish");
      launchBirthdayFireworks();
    }
  };

  const relightAll = () => {
    setLitCandles(Array.from({ length: totalCandles }, () => true));
  };

  return (
    <section id="cake" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#D9A7B8]/30 bg-white/80 px-5 py-10 text-center shadow-sm sm:px-10 sm:py-14">
        <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
          Make a Wish
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-4xl">
          {personalizeText(siteConfig.cake.heading)}
        </h2>
        <p className="mt-2 text-sm text-[#745462] sm:text-base">
          {allBlownOut
            ? "Every candle has carried your wish upward."
            : `${personalizeText(siteConfig.cake.subheading)} (${remaining} glowing)`}
        </p>

        {/* Interactive Cake Illustration */}
        <div className="relative mx-auto mt-12 flex max-w-xs flex-col items-center pt-6 sm:max-w-sm">
          {/* Candles Row */}
          <div className="relative z-20 flex items-end justify-center gap-4 sm:gap-6 -mb-1">
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => blowOutCandle(idx)}
                disabled={!isLit}
                aria-label={
                  isLit
                    ? `Blow out candle ${idx + 1}`
                    : `Candle ${idx + 1} blown out`
                }
                className="group relative flex min-h-[48px] min-w-[44px] cursor-pointer flex-col items-center justify-end focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A] rounded-lg disabled:cursor-default"
              >
                {/* Flame or Smoke */}
                <div className="relative h-8 w-6 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {isLit ? (
                      <motion.div
                        key="flame"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="animate-candle relative flex items-center justify-center"
                      >
                        <Flame
                          className="relative h-6 w-6 fill-[#F5B94C] text-[#E68A2E] drop-shadow-[0_0_6px_rgba(245,185,76,0.55)]"
                          aria-hidden="true"
                        />
                      </motion.div>
                    ) : (
                      <motion.span
                        key="smoke"
                        initial={{ opacity: 0.7, y: 4, scale: 0.6 }}
                        animate={{ opacity: 0, y: -16, scale: 1.4 }}
                        transition={{ duration: 0.7 }}
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full bg-[#B9A3AF]/60 blur-[2px]"
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Wick */}
                <span aria-hidden="true" className="h-2 w-0.5 bg-[#5F414E]" />

                {/* Striped Pastel Candle Stick */}
                <div
                  aria-hidden="true"
                  className="h-12 w-3.5 rounded-t-sm border border-[#D9A7B8]/60 bg-gradient-to-b from-[#FCE6EE] via-[#F2BED0] to-[#E6A3B9] shadow-xs transition-transform group-hover:-translate-y-0.5"
                />
              </button>
            ))}
          </div>

          {/* Top Frosting Tier */}
          <div className="relative z-10 h-14 w-52 rounded-t-2xl border border-[#E5B8C7]/60 bg-gradient-to-b from-[#FFFDFB] to-[#FCE9F0] shadow-xs sm:w-60">
            <div className="absolute inset-x-0 top-0 h-4 rounded-t-2xl bg-[#FFFDFB]" />
            {/* Gold pearls */}
            <div className="absolute inset-x-4 bottom-2 flex justify-between">
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <span
                  key={dot}
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#D9AF6B]/70"
                />
              ))}
            </div>
          </div>

          {/* Bottom Cake Tier */}
          <div className="relative z-10 -mt-1 h-20 w-64 rounded-t-xl rounded-b-lg border border-[#E5B8C7]/60 bg-gradient-to-b from-[#F9D8E4] to-[#F3C2D3] shadow-sm sm:w-76">
            <div className="flex h-full items-center justify-center">
              <span className="font-script text-xl text-[#7A354C]">
                Happy Birthday
              </span>
            </div>
          </div>

          {/* Cake Stand */}
          <div
            aria-hidden="true"
            className="h-3.5 w-72 rounded-full border border-[#D9B684]/50 bg-gradient-to-r from-[#F6E4C5] via-[#FFF6E5] to-[#F6E4C5] shadow-md sm:w-84"
          />
          <div
            aria-hidden="true"
            className="h-5 w-16 rounded-b-xl bg-gradient-to-b from-[#E5C687] to-[#CFA660] shadow-xs"
          />
          <div
            aria-hidden="true"
            className="h-2.5 w-32 rounded-full bg-[#DFBE82]"
          />
        </div>

        {/* Wish Message Reveal */}
        <AnimatePresence>
          {allBlownOut && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-9 max-w-lg rounded-2xl border border-[#C89B54]/35 bg-gradient-to-br from-[#FFF9F2] to-[#FDEEF3] p-6 shadow-xs"
            >
              <div className="flex items-center justify-center gap-2 text-[#C89B54]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.14em] uppercase">
                  Wish Sent
                </span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3D2430]">
                {personalizeText(siteConfig.cake.wishTitle)}
              </h3>
              <p className="mt-2 font-script text-2xl leading-snug text-[#8D3F59]">
                {personalizeText(siteConfig.cake.wishMessage)}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => launchBirthdayFireworks()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C95B7A] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B44A68] whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>More Fireworks</span>
                </button>
                <button
                  type="button"
                  onClick={relightAll}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D9A7B8]/50 bg-white px-5 py-2 text-xs font-medium text-[#745462] transition-colors hover:border-[#C95B7A]/50 hover:text-[#C95B7A] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{personalizeText(siteConfig.cake.relightLabel)}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
