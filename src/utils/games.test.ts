import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateQuizScore,
  calculateScratchRatio,
  checkPairMatch,
  createMemoryDeck,
} from "./games";
import type { MemoryPhoto, QuizQuestion } from "../config";

const sampleQuestions: QuizQuestion[] = [
  { id: 1, question: "Q1", options: ["A", "B"], correctIndex: 1, sweetNote: "Note 1" },
  { id: 2, question: "Q2", options: ["A", "B"], correctIndex: 0, sweetNote: "Note 2" },
];

const samplePhotos: MemoryPhoto[] = [
  { id: "p1", src: "/photos/photo1.jpg", caption: "C1", date: "D1", tiltDeg: -2 },
  { id: "p2", src: "/photos/photo2.jpg", caption: "C2", date: "D2", tiltDeg: 2 },
  { id: "p3", src: "/photos/photo3.jpg", caption: "C3", date: "D3", tiltDeg: -1 },
];

test("calculateQuizScore computes exact counts and percentage", () => {
  const full = calculateQuizScore({ 1: 1, 2: 0 }, sampleQuestions);
  assert.equal(full.correctCount, 2);
  assert.equal(full.totalCount, 2);
  assert.equal(full.percentage, 100);

  const half = calculateQuizScore({ 1: 1, 2: 1 }, sampleQuestions);
  assert.equal(half.correctCount, 1);
  assert.equal(half.percentage, 50);
});

test("createMemoryDeck builds pairs and checkPairMatch detects matching pairs", () => {
  let seed = 0.42;
  const deterministicRng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const deck = createMemoryDeck(samplePhotos, deterministicRng);
  assert.equal(deck.length, 6);
  const p1Cards = deck.filter((c) => c.pairId === "p1");
  const p2Card = deck.find((c) => c.pairId === "p2")!;
  assert.equal(p1Cards.length, 2);
  assert.equal(checkPairMatch(deck, p1Cards[0].uid, p1Cards[1].uid), true);
  assert.equal(checkPairMatch(deck, p1Cards[0].uid, p1Cards[0].uid), false);
  assert.equal(checkPairMatch(deck, p1Cards[0].uid, p2Card.uid), false);
});

test("calculateScratchRatio measures cleared alpha ratio", () => {
  // 8 pixels -> 32 bytes; 4 opaque (255), 4 transparent (0)
  const buf = new Uint8ClampedArray(32);
  buf[3] = 255;
  buf[7] = 0;
  buf[11] = 255;
  buf[15] = 0;
  buf[19] = 255;
  buf[23] = 0;
  buf[27] = 255;
  buf[31] = 0;
  const ratio = calculateScratchRatio(buf);
  assert.equal(ratio, 0.5);
});
