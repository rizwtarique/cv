import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "./config";
import { AmbientEffects } from "./components/AmbientEffects";
import { GiftBoxIntro } from "./components/GiftBoxIntro";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { BirthdayCakeSection } from "./components/BirthdayCakeSection";
import { LoveCounterSection } from "./components/LoveCounterSection";
import { StoryTimelineSection } from "./components/StoryTimelineSection";
import { MemoryWallSection } from "./components/MemoryWallSection";
import { ReasonsSection } from "./components/ReasonsSection";
import { LoveLetterSection } from "./components/LoveLetterSection";
import { OpenWhenSection } from "./components/OpenWhenSection";
import { CoupleGamesSection } from "./components/CoupleGamesSection";
import { LoveCouponsSection } from "./components/LoveCouponsSection";
import { launchConfettiBurst, playGentleChime } from "./utils/confetti";

function isAutostartRequested(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("autostart") === "1";
}

export default function App() {
  const [isGiftOpened, setIsGiftOpened] = useState<boolean>(isAutostartRequested);
  const [hasMusic, setHasMusic] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenGift = () => {
    setIsGiftOpened(true);
    playGentleChime("open");
    launchConfettiBurst();

    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.45;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          setHasMusic(true);
        })
        .catch(() => {
          // Autoplay or missing song file handled gracefully
        });
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    if (!nextMuted && audio.paused) {
      audio.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#3D2430]">
        {/* Optional background song (automatically hides player if missing) */}
        {siteConfig.music.src && (
          <audio
            ref={audioRef}
            src={siteConfig.music.src}
            loop
            preload="none"
            onPlay={() => setHasMusic(true)}
            onError={() => setHasMusic(false)}
          />
        )}

        {/* Ambient floating petals, desktop heart cursor + sparkle trail, touch tap hearts */}
        <AmbientEffects />

        {/* Section 1: Opening Gift Box */}
        <AnimatePresence>
          {!isGiftOpened && <GiftBoxIntro onOpen={handleOpenGift} />}
        </AnimatePresence>

        {/* Main Single-Page Birthday Keepsake */}
        {isGiftOpened && (
          <div className="relative z-20">
            <Navbar
              hasMusic={hasMusic}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />

            <main>
              {/* Section 2: Birthday Hero & IST Countdown */}
              <HeroSection />

              {/* Section 3: Interactive Birthday Cake & Fireworks */}
              <BirthdayCakeSection />

              {/* Section 4: Live Love Counter */}
              <LoveCounterSection />

              {/* Section 5: Our Story Vertical Timeline */}
              <StoryTimelineSection />

              {/* Section 6: Polaroid Memory Wall + Lightbox */}
              <MemoryWallSection />

              {/* Section 7: Reasons I Love You Flip Cards */}
              <ReasonsSection />

              {/* Section 8: Wax-Sealed Love Letter */}
              <LoveLetterSection />

              {/* Section 9: "Open When..." Letters */}
              <OpenWhenSection />

              {/* Section 10: Couple Games (Quiz & Memory Match) */}
              <CoupleGamesSection />

              {/* Section 11: Scratch-Card Love Coupons */}
              <LoveCouponsSection />
            </main>

            <footer className="border-t border-[#D9A7B8]/25 bg-white/50 px-4 py-8 text-center text-xs text-[#745462]">
              <p className="inline-flex items-center gap-1.5">
                <span>Made with</span>
                <Heart className="h-3.5 w-3.5 fill-[#C95B7A] text-[#C95B7A]" aria-hidden="true" />
                <span>
                  for {siteConfig.herName} · From {siteConfig.yourName}
                </span>
              </p>
            </footer>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
