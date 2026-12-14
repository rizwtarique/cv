import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X } from "lucide-react";
import { personalizeText, siteConfig, type OpenWhenLetter } from "../config";

export function OpenWhenSection() {
  const [selectedLetter, setSelectedLetter] = useState<OpenWhenLetter | null>(null);

  useEffect(() => {
    if (!selectedLetter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLetter(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLetter]);

  return (
    <section id="open-when" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            Kept Safely For Later
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
            {personalizeText(siteConfig.openWhen.heading)}
          </h2>
          <p className="mt-2 text-sm text-[#745462] sm:text-base">
            {personalizeText(siteConfig.openWhen.subheading)}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {siteConfig.openWhen.letters.map((letter) => (
            <motion.button
              key={letter.id}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              aria-label={personalizeText(letter.label)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              className="group flex min-h-[120px] cursor-pointer items-center justify-between gap-4 rounded-3xl border border-[#D9A7B8]/35 bg-white/85 p-6 text-left shadow-xs transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A]"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-[#9A6073]">
                  {personalizeText(letter.moodTag)}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3D2430] transition-colors group-hover:text-[#C95B7A]">
                  {personalizeText(letter.label)}
                </h3>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FDEEF3] text-[#C95B7A] transition-colors group-hover:bg-[#C95B7A] group-hover:text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Letter Modal */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={personalizeText(selectedLetter.label)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1720]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-texture relative max-h-[86vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#D9A7B8]/50 p-6 shadow-2xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#9A6073] uppercase">
                    {personalizeText(selectedLetter.moodTag)}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3D2430] sm:text-3xl">
                    {personalizeText(selectedLetter.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLetter(null)}
                  aria-label="Close letter"
                  className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-[#FDEEF3] text-[#C95B7A] transition-colors hover:bg-[#F7D7E3]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-4 font-script text-2xl leading-relaxed text-[#3D2430]">
                {selectedLetter.body.map((p, idx) => (
                  <p key={idx}>{personalizeText(p)}</p>
                ))}
              </div>

              <p className="mt-7 border-t border-[#D9A7B8]/30 pt-5 font-script text-2xl font-semibold text-[#C95B7A]">
                {personalizeText(selectedLetter.signOff)}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
