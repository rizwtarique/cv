import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PartyPopper, Sparkles } from "lucide-react";
import { personalizeText, siteConfig } from "../config";
import { getBirthdayCountdown } from "../utils/dates";
import { launchConfettiBurst } from "../utils/confetti";
import { SmartPhoto } from "./SmartPhoto";

export function HeroSection() {
  const [now, setNow] = useState(() => new Date());
  const [previewCelebration, setPreviewCelebration] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = getBirthdayCountdown(siteConfig.birthdayDate, now);
  const showCelebration = countdown.isBirthdayToday || previewCelebration;

  const handleCelebrateClick = () => {
    launchConfettiBurst();
  };

  const featuredPhoto = siteConfig.memoryWall.photos[siteConfig.memoryWall.photos.length - 1];

  return (
    <section id="hero" className="relative overflow-hidden px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Typography & Countdown / Celebration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            {personalizeText(siteConfig.hero.kicker)}
          </p>

          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#3D2430] sm:text-6xl">
            {personalizeText(siteConfig.hero.titlePrefix)}{" "}
            <span className="block italic font-medium text-[#C95B7A] sm:inline">
              {siteConfig.herName}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6E4F5D] sm:text-lg lg:mx-0">
            {personalizeText(siteConfig.hero.subtitle)}
          </p>

          {/* Countdown or Celebration card */}
          <div className="mt-8 rounded-3xl border border-[#D9A7B8]/35 bg-white/85 p-5 shadow-sm backdrop-blur-xs sm:p-6">
            {showCelebration ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-2 text-[#C95B7A] lg:justify-start">
                  <PartyPopper className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-serif text-2xl font-semibold text-[#3D2430]">
                    {personalizeText(siteConfig.hero.celebrationHeadline)}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#6E4F5D] sm:text-base">
                  {personalizeText(siteConfig.hero.celebrationMessage)}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
                  <button
                    type="button"
                    onClick={handleCelebrateClick}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C95B7A] px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#B44A68] whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Throw More Confetti</span>
                  </button>
                  {previewCelebration && !countdown.isBirthdayToday && (
                    <button
                      type="button"
                      onClick={() => setPreviewCelebration(false)}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[#D9A7B8]/50 px-4 py-2 text-xs font-medium text-[#745462] transition-colors hover:border-[#C95B7A]/50 hover:text-[#C95B7A] whitespace-nowrap shrink-0"
                    >
                      {personalizeText(siteConfig.hero.backToCountdownLabel)}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A6775]">
                  <span>{personalizeText(siteConfig.hero.countdownLabel)}</span>
                  <span aria-hidden="true">IST (UTC+05:30)</span>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-4">
                  {[
                    { label: "Days", value: countdown.days },
                    { label: "Hours", value: countdown.hours },
                    { label: "Minutes", value: countdown.minutes },
                    { label: "Seconds", value: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-2xl border border-[#D9A7B8]/25 bg-[#FFF9F7] px-2 py-3 text-center sm:py-4"
                    >
                      <div className="font-serif text-2xl font-semibold tabular-nums text-[#3D2430] sm:text-4xl">
                        {String(unit.value).padStart(2, "0")}
                      </div>
                      <div className="mt-1 text-[11px] font-medium tracking-wide text-[#8A6775] uppercase">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 lg:justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewCelebration(true);
                      launchConfettiBurst();
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#C95B7A] underline decoration-[#C95B7A]/40 underline-offset-4 transition-colors hover:text-[#A94260]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{personalizeText(siteConfig.hero.previewCelebrationLabel)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCelebrateClick}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-[#C95B7A]/35 bg-[#FDEEF3] px-4 py-1.5 text-xs font-medium text-[#A94260] transition-colors hover:bg-[#F9DDE6] whitespace-nowrap shrink-0"
                  >
                    Celebrate Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right column: Framed romantic keepsake polaroid */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div className="paper-texture rounded-2xl border border-[#D9A7B8]/35 p-4 pb-6 shadow-md">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FBE9EF]">
              <SmartPhoto
                src={featuredPhoto?.src || "/photos/photo6.jpg"}
                alt={featuredPhoto?.caption || `Birthday celebration for ${siteConfig.herName}`}
                fallbackLabel={siteConfig.herName}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
              <p className="font-script text-2xl text-[#4E2D3B]">
                {siteConfig.herName}&apos;s Day
              </p>
              <span className="text-xs text-[#8A6775] whitespace-nowrap">
                {siteConfig.birthdayDate}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
