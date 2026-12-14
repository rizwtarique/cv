import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, RotateCw } from "lucide-react";
import { personalizeText, siteConfig } from "../config";

export function ReasonsSection() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="reasons" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            All The Little Things
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
            {personalizeText(siteConfig.reasons.heading)}
          </h2>
          <p className="mt-2 text-sm text-[#745462] sm:text-base">
            {personalizeText(siteConfig.reasons.subheading)}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.reasons.cards.map((card, index) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => toggleCard(card.id)}
                aria-pressed={isFlipped}
                aria-label={`${personalizeText(card.frontTitle)} — tap to flip`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="perspective-1000 group h-52 w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A] rounded-3xl"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-out ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* Card Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#D9A7B8]/35 bg-gradient-to-br from-white via-[#FFF7FA] to-[#F7ECF9] p-6 shadow-sm transition-shadow group-hover:shadow-md">
                    <div className="flex items-center justify-between text-[#C95B7A]">
                      <span className="text-xs font-medium tracking-wider text-[#9A6073]">
                        0{index + 1}
                      </span>
                      <Heart className="h-4 w-4 text-[#C95B7A]/80" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3D2430]">
                      {personalizeText(card.frontTitle)}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#8A6775]">
                      <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tap to reveal</span>
                    </div>
                  </div>

                  {/* Card Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#C89B54]/40 bg-gradient-to-br from-[#FDEEF3] via-[#FFF9F7] to-[#F3ECFB] p-6 shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#C95B7A]">
                        {personalizeText(card.frontTitle)}
                      </span>
                      <Heart className="h-4 w-4 fill-[#C95B7A] text-[#C95B7A]" aria-hidden="true" />
                    </div>
                    <p className="font-script text-2xl leading-snug text-[#4E2D3B]">
                      {personalizeText(card.backNote)}
                    </p>
                    <span className="text-xs text-[#8A6775]">Tap to turn back</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
