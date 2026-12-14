import { Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "../config";

interface NavbarProps {
  hasMusic: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
}

export function Navbar({ hasMusic, isMuted, onToggleMute }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[#D9A7B8]/25 bg-[#FFF9F7]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#hero"
          className="font-serif text-lg font-semibold tracking-tight text-[#3D2430] whitespace-nowrap shrink-0"
        >
          {siteConfig.herName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Birthday sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#745462]"
        >
          <a
            href="#story"
            className="transition-colors hover:text-[#C95B7A] whitespace-nowrap shrink-0"
          >
            Our Story
          </a>
          <a
            href="#memories"
            className="transition-colors hover:text-[#C95B7A] whitespace-nowrap shrink-0"
          >
            Memories
          </a>
          <a
            href="#letter"
            className="transition-colors hover:text-[#C95B7A] whitespace-nowrap shrink-0"
          >
            Letters
          </a>
          <a
            href="#games"
            className="transition-colors hover:text-[#C95B7A] whitespace-nowrap shrink-0"
          >
            Games
          </a>
          <a
            href="#coupons"
            className="transition-colors hover:text-[#C95B7A] whitespace-nowrap shrink-0"
          >
            Coupons
          </a>
        </nav>

        {/* Zone 3: Single primary action (Music toggle when song exists, or quick jump to cake) */}
        <div className="flex items-center shrink-0">
          {hasMusic ? (
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? "Unmute background music" : "Mute background music"}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D9A7B8]/40 bg-white/80 px-4 py-1.5 text-xs font-medium text-[#3D2430] transition-colors hover:border-[#C95B7A]/50 hover:text-[#C95B7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A] whitespace-nowrap shrink-0"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#9A6073]" aria-hidden="true" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#C95B7A]" aria-hidden="true" />
                  <span>Playing</span>
                </>
              )}
            </button>
          ) : (
            <a
              href="#cake"
              className="inline-flex min-h-[40px] items-center rounded-full bg-[#C95B7A] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#B44A68] whitespace-nowrap shrink-0"
            >
              Make a Wish
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
