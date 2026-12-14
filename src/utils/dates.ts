export interface IstDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number;
  minute: number;
  second: number;
}

export interface ParsedIsoDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export interface CountdownResult {
  isBirthdayToday: boolean;
  isPlaceholder: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface LoveDurationResult {
  isPlaceholder: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/**
 * Converts any Date into India Standard Time (UTC+05:30) calendar & clock components.
 */
export function getIstDateParts(now: Date = new Date()): IstDateParts {
  const istTime = new Date(now.getTime() + IST_OFFSET_MS);
  return {
    year: istTime.getUTCFullYear(),
    month: istTime.getUTCMonth() + 1,
    day: istTime.getUTCDate(),
    hour: istTime.getUTCHours(),
    minute: istTime.getUTCMinutes(),
    second: istTime.getUTCSeconds(),
  };
}

/**
 * Parses a strict YYYY-MM-DD date string; returns null for placeholders like "[BIRTHDAY DATE]".
 */
export function parseIsoDate(value: string): ParsedIsoDate | null {
  const trimmed = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

/**
 * Computes a UTC timestamp corresponding to 00:00:00 IST on the given (year, month, day).
 */
export function istMidnightUtcMs(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day, 0, 0, 0, 0) - IST_OFFSET_MS;
}

function splitDurationMs(diffMs: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const safeMs = Math.max(0, diffMs);
  const totalSeconds = Math.floor(safeMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

/**
 * Calculates countdown to the next birthday occurrence in India Standard Time (IST).
 * If today in IST matches month & day, `isBirthdayToday` is true!
 * If `birthdayDateStr` is still a placeholder, generates a live preview countdown to
 * 7 days from today in IST with `isPlaceholder: true` so the clock still ticks cleanly.
 */
export function getBirthdayCountdown(
  birthdayDateStr: string,
  now: Date = new Date()
): CountdownResult {
  const istNow = getIstDateParts(now);
  const parsed = parseIsoDate(birthdayDateStr);

  if (!parsed) {
    // Live preview target: 7 days ahead at IST midnight
    const targetUtcMs =
      istMidnightUtcMs(istNow.year, istNow.month, istNow.day) + 7 * 86400 * 1000;
    const parts = splitDurationMs(targetUtcMs - now.getTime());
    return {
      isBirthdayToday: false,
      isPlaceholder: true,
      ...parts,
    };
  }

  if (istNow.month === parsed.month && istNow.day === parsed.day) {
    return {
      isBirthdayToday: true,
      isPlaceholder: false,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  let targetYear = istNow.year;
  const candidateUtcMs = istMidnightUtcMs(targetYear, parsed.month, parsed.day);
  if (candidateUtcMs <= now.getTime()) {
    targetYear += 1;
  }

  const nextBirthdayUtcMs = istMidnightUtcMs(targetYear, parsed.month, parsed.day);
  const parts = splitDurationMs(nextBirthdayUtcMs - now.getTime());

  return {
    isBirthdayToday: false,
    isPlaceholder: false,
    ...parts,
  };
}

/**
 * Calculates elapsed days, hours, minutes, and seconds since `anniversaryDateStr` (IST midnight).
 * When still a placeholder, uses a 365-day preview baseline so the counter ticks live without NaN.
 */
export function getLoveDuration(
  anniversaryDateStr: string,
  now: Date = new Date()
): LoveDurationResult {
  const parsed = parseIsoDate(anniversaryDateStr);
  if (!parsed) {
    const istNow = getIstDateParts(now);
    const previewStartUtcMs =
      istMidnightUtcMs(istNow.year, istNow.month, istNow.day) - 365 * 86400 * 1000;
    const parts = splitDurationMs(now.getTime() - previewStartUtcMs);
    return {
      isPlaceholder: true,
      ...parts,
    };
  }

  const startUtcMs = istMidnightUtcMs(parsed.year, parsed.month, parsed.day);
  const parts = splitDurationMs(now.getTime() - startUtcMs);
  return {
    isPlaceholder: false,
    ...parts,
  };
}
