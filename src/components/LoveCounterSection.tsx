import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { personalizeText, siteConfig } from "../config";
import { getLoveDuration } from "../utils/dates";

export function LoveCounterSection() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const duration = getLoveDuration(siteConfig.anniversaryDate, now);

  const units = [
    { label: "Days", value: duration.days },
    { label: "Hours", value: duration.hours },
    { label: "Minutes", value: duration.minutes },
    { label: "Seconds", value: duration.seconds },
  ];

  return (
    <section id="love-counter" className="px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl text-center"
      >
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FBE9EF] text-[#C95B7A]">
          <Heart className="h-4 w-4 fill-[#C95B7A]" aria-hidden="true" />
        </div>

        <h2 className="font-serif text-3xl font-semibold text-[#3D2430] sm:text-4xl">
          {personalizeText(siteConfig.loveCounter.heading)}
        </h2>
        <p className="mt-2 text-sm text-[#745462] sm:text-base">
          {personalizeText(siteConfig.loveCounter.subheading)}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-3xl border border-[#D9A7B8]/30 bg-white/85 px-4 py-6 shadow-xs"
            >
              <div className="font-serif text-4xl font-semibold tabular-nums text-[#C95B7A] sm:text-5xl">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="mt-2 text-xs font-medium tracking-[0.15em] text-[#745462] uppercase">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 font-script text-2xl text-[#8D3F59]">
          {personalizeText(siteConfig.loveCounter.footerNote)}
        </p>
      </motion.div>
    </section>
  );
}
