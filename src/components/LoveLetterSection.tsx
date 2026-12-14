import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";
import { personalizeText, siteConfig } from "../config";

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
          From My Heart
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
          {personalizeText(siteConfig.loveLetter.heading)}
        </h2>
        <p className="mt-2 text-sm text-[#745462] sm:text-base">
          {personalizeText(siteConfig.loveLetter.subheading)}
        </p>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-lg"
              >
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label="Open birthday love letter envelope"
                  className="group relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#D9A7B8]/50 bg-gradient-to-b from-[#FDF1F5] to-[#F7DFE8] px-6 py-14 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A]"
                >
                  {/* Envelope flap lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-28 border-b border-[#D9A7B8]/40 bg-gradient-to-b from-[#FFF9F7]/70 to-transparent"
                  />

                  {/* Wax Seal */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E5C687]/80 bg-[#C95B7A] text-white shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Heart className="h-7 w-7 fill-white" aria-hidden="true" />
                  </div>

                  <p className="relative z-10 mt-6 font-script text-3xl text-[#3D2430]">
                    {personalizeText(siteConfig.loveLetter.envelopeLabel)}
                  </p>
                  <span className="relative z-10 mt-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-5 py-2 text-xs font-medium text-[#A94260] shadow-xs">
                    <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{personalizeText(siteConfig.loveLetter.openButtonLabel)}</span>
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="paper-texture mx-auto max-w-2xl rounded-3xl border border-[#D9A7B8]/40 px-6 py-10 text-left shadow-lg sm:px-12 sm:py-12"
              >
                <p className="font-script text-3xl text-[#C95B7A]">
                  {personalizeText(siteConfig.loveLetter.salutation)}
                </p>

                <div className="mt-6 space-y-5 font-script text-2xl leading-relaxed text-[#3D2430] sm:text-[26px]">
                  {siteConfig.loveLetter.paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.12 }}
                    >
                      {personalizeText(para)}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#D9A7B8]/30 pt-6">
                  <p className="font-script text-2xl text-[#745462]">
                    {personalizeText(siteConfig.loveLetter.closing)}
                  </p>
                  <p className="mt-1 font-script text-3xl font-semibold text-[#C95B7A]">
                    {personalizeText(siteConfig.loveLetter.signature)}
                  </p>
                </div>

                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#D9A7B8]/50 bg-white px-6 py-2 text-xs font-medium text-[#745462] transition-colors hover:border-[#C95B7A]/50 hover:text-[#C95B7A]"
                  >
                    {personalizeText(siteConfig.loveLetter.closeButtonLabel)}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
