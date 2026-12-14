import type { MemoryPhoto, QuizQuestion } from "../config";

export interface QuizScoreSummary {
  correctCount: number;
  totalCount: number;
  percentage: number;
  message: string;
}

export interface MemoryCard {
  uid: string;
  pairId: string;
  src: string;
  caption: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export function calculateQuizScore(
  answers: Record<number, number>,
  questions: readonly QuizQuestion[]
): QuizScoreSummary {
  const totalCount = questions.length;
  if (totalCount === 0) {
    return {
      correctCount: 0,
      totalCount: 0,
      percentage: 100,
      message: "You know us by heart.",
    };
  }

  let correctCount = 0;
  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
    }
  }

  const percentage = Math.round((correctCount / totalCount) * 100);
  let message = "Always learning new things about each other!";
  if (percentage === 100) {
    message = "100% — You know us inside and out, soulmate!";
  } else if (percentage >= 75) {
    message = "You really know my heart inside out!";
  } else if (percentage >= 50) {
    message = "So close — good thing we have forever to practice!";
  }

  return { correctCount, totalCount, percentage, message };
}

/**
 * Creates a shuffled deck of pairs from up to 6 photos (12 cards total).
 * Accepts an optional deterministic PRNG for repeatable unit tests.
 */
export function createMemoryDeck(
  photos: readonly MemoryPhoto[],
  randomFn: () => number = Math.random
): MemoryCard[] {
  const selected = photos.slice(0, 6);
  const deck: MemoryCard[] = [];

  for (const photo of selected) {
    deck.push({
      uid: `${photo.id}-a`,
      pairId: photo.id,
      src: photo.src,
      caption: photo.caption,
      isFlipped: false,
      isMatched: false,
    });
    deck.push({
      uid: `${photo.id}-b`,
      pairId: photo.id,
      src: photo.src,
      caption: photo.caption,
      isFlipped: false,
      isMatched: false,
    });
  }

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    const temp = deck[i];
    deck[i] = deck[j];
    deck[j] = temp;
  }

  return deck;
}

export function checkPairMatch(
  cards: readonly MemoryCard[],
  firstUid: string,
  secondUid: string
): boolean {
  if (firstUid === secondUid) return false;
  const first = cards.find((c) => c.uid === firstUid);
  const second = cards.find((c) => c.uid === secondUid);
  if (!first || !second) return false;
  return first.pairId === second.pairId;
}

/**
 * Computes percentage of transparent pixels scratched away from an RGBA ImageData buffer.
 */
export function calculateScratchRatio(rgbaData: Uint8ClampedArray): number {
  if (rgbaData.length === 0) return 0;
  let cleared = 0;
  let sampled = 0;
  for (let i = 3; i < rgbaData.length; i += 4) {
    sampled += 1;
    if (rgbaData[i] < 128) {
      cleared += 1;
    }
  }
  return sampled === 0 ? 0 : cleared / sampled;
}
