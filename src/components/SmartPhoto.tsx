import { useState } from "react";
import { Heart } from "lucide-react";

interface SmartPhotoProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

/**
 * Resilient image frame:
 * - Always renders cleanly with `referrerPolicy="no-referrer"`.
 * - If a photo file in `public/photos/` is missing or fails to load,
 *   seamlessly displays a soft blush-lavender keepsake placeholder instead
 *   of a broken image icon.
 */
export function SmartPhoto({ src, alt, className = "", fallbackLabel }: SmartPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBE9EF] via-[#F6EFFA] to-[#FDF3EA] text-[#8F596C] p-4 text-center ${className}`}
      >
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A7B8]/40 bg-white/75 shadow-sm">
          <Heart className="h-5 w-5 text-[#C95B7A]" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-[#4E2D3B]">
          {fallbackLabel || alt || "Our Memory"}
        </p>
        <p className="mt-1 text-xs text-[#8A6775]">Add photo in public/photos/</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
