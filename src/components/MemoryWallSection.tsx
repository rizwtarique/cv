import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { personalizeText, siteConfig } from "../config";
import { SmartPhoto } from "./SmartPhoto";

export function MemoryWallSection() {
  const photos = siteConfig.memoryWall.photos;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="memories" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            Polaroids
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
            {personalizeText(siteConfig.memoryWall.heading)}
          </h2>
          <p className="mt-2 text-sm text-[#745462] sm:text-base">
            {personalizeText(siteConfig.memoryWall.subheading)}
          </p>
        </div>

        {/* Tilted Polaroid Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open memory: ${personalizeText(photo.caption)}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: `${photo.tiltDeg}deg` }}
              className="paper-texture group cursor-pointer rounded-xl border border-[#D9A7B8]/35 p-3.5 pb-5 text-left shadow-md transition-shadow hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#FBE9EF]">
                <SmartPhoto
                  src={photo.src}
                  alt={personalizeText(photo.caption)}
                  fallbackLabel={personalizeText(photo.date)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3.5 px-1">
                <p className="font-script text-xl leading-snug text-[#4E2D3B]">
                  {personalizeText(photo.caption)}
                </p>
                <p className="mt-1.5 text-xs text-[#8A6775]">
                  {personalizeText(photo.date)}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Swipe & Keyboard Navigation */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (delta > 50) showPrev();
              else if (delta < -50) showNext();
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1720]/85 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl"
            >
              {/* Top close & counter bar */}
              <div className="mb-3 flex items-center justify-between text-white/90">
                <span className="text-xs font-medium tracking-wider uppercase">
                  {(activeIndex ?? 0) + 1} / {photos.length} ·{" "}
                  {personalizeText(activePhoto.date)}
                </span>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close photo"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Polaroid Lightbox Frame */}
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0.6, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="paper-texture rounded-2xl p-3.5 pb-6 shadow-2xl sm:p-5 sm:pb-7"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FBE9EF]">
                  <SmartPhoto
                    src={activePhoto.src}
                    alt={personalizeText(activePhoto.caption)}
                    fallbackLabel={personalizeText(activePhoto.date)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 px-1 text-center font-script text-2xl text-[#3D2430] sm:text-3xl">
                  {personalizeText(activePhoto.caption)}
                </p>
              </motion.div>

              {/* Prev / Next Controls */}
              <div className="mt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/25 whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="text-xs text-white/70 sm:hidden">Swipe photo</span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/25 whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
