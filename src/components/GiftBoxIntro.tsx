import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { personalizeText, siteConfig } from "../config";

interface GiftBoxIntroProps {
  onOpen: () => void;
}

export function GiftBoxIntro({ onOpen }: GiftBoxIntroProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleTapGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 420);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(250, 224, 232, 0.92), transparent 55%), radial-gradient(circle at 80% 78%, rgba(235, 226, 248, 0.9), transparent 55%), #FFF9F7",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex w-full max-w-md flex-col items-center"
      >
        <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
          {personalizeText(siteConfig.giftBox.eyebrow)}
        </p>

        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#3D2430] sm:text-5xl">
          {siteConfig.herName},{" "}
          <span className="italic font-medium text-[#C95B7A]">
            {personalizeText(siteConfig.giftBox.headlineSuffix)}
          </span>
        </h1>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#745462] sm:text-base">
          {personalizeText(siteConfig.giftBox.subtext)}
        </p>

        {/* Interactive Gift Box */}
        <motion.button
          type="button"
          onClick={handleTapGift}
          aria-label={`Open birthday gift for ${siteConfig.herName}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-10 flex h-56 w-56 cursor-pointer flex-col items-center justify-center rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A] focus-visible:ring-offset-4"
        >
          {/* Soft blush aura */}
          <span
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#F7D2DE]/65 via-[#EDE3FA]/65 to-[#F9E7C4]/65 blur-2xl transition-transform duration-500 group-hover:scale-110"
          />

          {/* Gift Box Lid */}
          <motion.div
            animate={
              isOpening
                ? { y: -44, rotate: -12, opacity: 0 }
                : { y: [0, -4, 0], rotate: 0, opacity: 1 }
            }
            transition={
              isOpening
                ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative z-20 flex flex-col items-center"
          >
            {/* Champagne Gold Ribbon Bow */}
            <div className="relative -mb-2 flex items-center justify-center">
              <div className="h-7 w-9 -rotate-12 rounded-full border-[3px] border-[#C89B54] bg-[#F7E6C4]/80 shadow-xs" />
              <div className="h-7 w-9 rotate-12 rounded-full border-[3px] border-[#C89B54] bg-[#F7E6C4]/80 shadow-xs -ml-2" />
              <div className="absolute h-4 w-4 rounded-full bg-[#C89B54] shadow-xs" />
            </div>

            {/* Lid Box */}
            <div className="relative h-10 w-44 rounded-xl border border-[#D9A7B8]/60 bg-gradient-to-b from-[#FCE8EE] to-[#F5CEDB] shadow-md">
              <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#C89B54] via-[#E5C687] to-[#C89B54]" />
            </div>
          </motion.div>

          {/* Gift Box Body */}
          <motion.div
            animate={isOpening ? { scale: 0.94, opacity: 0.5 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 -mt-1 flex h-32 w-40 items-center justify-center rounded-b-2xl border border-t-0 border-[#D9A7B8]/60 bg-gradient-to-b from-[#F9DBE4] to-[#F1C0D0] shadow-lg"
          >
            <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#C89B54] via-[#E5C687] to-[#C89B54]" />
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B54]/60 bg-[#FFF9F7] shadow-sm">
              <Gift className="h-5 w-5 text-[#C95B7A]" aria-hidden="true" />
            </div>
          </motion.div>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleTapGift}
          whileTap={{ scale: 0.97 }}
          className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C95B7A] px-7 py-3 text-sm font-medium text-white shadow-md shadow-[#C95B7A]/20 transition-colors hover:bg-[#B44A68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{personalizeText(siteConfig.giftBox.buttonLabel)}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
