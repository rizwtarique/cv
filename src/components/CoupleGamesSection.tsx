import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Heart, RotateCcw, Sparkles } from "lucide-react";
import { personalizeText, siteConfig } from "../config";
import {
  calculateQuizScore,
  checkPairMatch,
  createMemoryDeck,
  type MemoryCard,
} from "../utils/games";
import { launchConfettiBurst } from "../utils/confetti";
import { SmartPhoto } from "./SmartPhoto";

type GameTab = "quiz" | "memory";

export function CoupleGamesSection() {
  const [activeTab, setActiveTab] = useState<GameTab>("quiz");

  // --- Quiz state ---
  const questions = siteConfig.games.quizQuestions;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = questions[currentIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isAnswered = selectedOption !== undefined;
  const scoreSummary = calculateQuizScore(answers, questions);

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion || isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      launchConfettiBurst();
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setQuizFinished(false);
  };

  // --- Memory Match state ---
  const [deck, setDeck] = useState<MemoryCard[]>(() =>
    createMemoryDeck(siteConfig.memoryWall.photos)
  );
  const [flippedPair, setFlippedPair] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const matchedPairsCount = deck.filter((c) => c.isMatched).length / 2;
  const totalPairs = deck.length / 2;
  const memoryWon = totalPairs > 0 && matchedPairsCount === totalPairs;

  useEffect(() => {
    if (memoryWon) {
      launchConfettiBurst();
    }
  }, [memoryWon]);

  const handleFlipMemoryCard = (uid: string) => {
    if (isChecking) return;
    const target = deck.find((c) => c.uid === uid);
    if (!target || target.isFlipped || target.isMatched) return;

    const updatedDeck = deck.map((c) =>
      c.uid === uid ? { ...c, isFlipped: true } : c
    );
    const nextFlipped = [...flippedPair, uid];
    setDeck(updatedDeck);
    setFlippedPair(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstUid, secondUid] = nextFlipped;
      const isMatch = checkPairMatch(updatedDeck, firstUid, secondUid);

      if (isMatch) {
        setDeck((prev) =>
          prev.map((c) =>
            c.uid === firstUid || c.uid === secondUid
              ? { ...c, isMatched: true }
              : c
          )
        );
        setFlippedPair([]);
      } else {
        setIsChecking(true);
        window.setTimeout(() => {
          setDeck((prev) =>
            prev.map((c) =>
              c.uid === firstUid || c.uid === secondUid
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedPair([]);
          setIsChecking(false);
        }, 700);
      }
    }
  };

  const resetMemoryGame = () => {
    setDeck(createMemoryDeck(siteConfig.memoryWall.photos));
    setFlippedPair([]);
    setMoves(0);
    setIsChecking(false);
  };

  return (
    <section id="games" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            Play Together
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
            {personalizeText(siteConfig.games.heading)}
          </h2>
          <p className="mt-2 text-sm text-[#745462] sm:text-base">
            {personalizeText(siteConfig.games.subheading)}
          </p>

          {/* Segmented Game Switcher */}
          <div
            role="tablist"
            aria-label="Couple games"
            className="mt-7 inline-flex rounded-full border border-[#D9A7B8]/40 bg-white/85 p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "quiz"}
              onClick={() => setActiveTab("quiz")}
              className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === "quiz"
                  ? "bg-[#C95B7A] text-white shadow-xs"
                  : "text-[#745462] hover:text-[#3D2430]"
              }`}
            >
              {personalizeText(siteConfig.games.quizTitle)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "memory"}
              onClick={() => setActiveTab("memory")}
              className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === "memory"
                  ? "bg-[#C95B7A] text-white shadow-xs"
                  : "text-[#745462] hover:text-[#3D2430]"
              }`}
            >
              {personalizeText(siteConfig.games.memoryTitle)}
            </button>
          </div>
        </div>

        {/* Game Panel */}
        <div className="mt-8 rounded-3xl border border-[#D9A7B8]/35 bg-white/85 p-5 shadow-sm sm:p-9">
          {activeTab === "quiz" ? (
            quizFinished ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-4 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDEEF3] text-[#C95B7A]">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-medium tracking-wider text-[#9A6073] uppercase">
                  Quiz Complete
                </p>
                <h3 className="mt-2 font-serif text-4xl font-semibold tabular-nums text-[#3D2430]">
                  {scoreSummary.correctCount} / {scoreSummary.totalCount}
                </h3>
                <p className="mt-3 font-script text-2xl text-[#8D3F59]">
                  {scoreSummary.message}
                </p>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C95B7A] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B44A68]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Play Quiz Again</span>
                </button>
              </motion.div>
            ) : currentQuestion ? (
              <div>
                <div className="flex items-center justify-between text-xs text-[#8A6775]">
                  <span>
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                  <span className="tabular-nums">
                    Score: {scoreSummary.correctCount}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#3D2430] sm:text-3xl">
                  {personalizeText(currentQuestion.question)}
                </h3>

                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((option, optIdx) => {
                    const isPicked = selectedOption === optIdx;
                    const isCorrect = optIdx === currentQuestion.correctIndex;
                    let styleClass =
                      "border-[#D9A7B8]/35 bg-[#FFF9F7] text-[#3D2430] hover:border-[#C95B7A]/60 hover:bg-[#FDEEF3]/60";

                    if (isAnswered) {
                      if (isCorrect) {
                        styleClass =
                          "border-[#6FA87A] bg-[#EFF8F1] text-[#265430]";
                      } else if (isPicked) {
                        styleClass =
                          "border-[#C95B7A] bg-[#FDEEF3] text-[#8D314B]";
                      } else {
                        styleClass =
                          "border-[#D9A7B8]/20 bg-white/60 text-[#9B838D]";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default sm:text-base ${styleClass}`}
                      >
                        <span>{personalizeText(option)}</span>
                        {isAnswered && isCorrect && (
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D9A7B8]/30 bg-[#FFF9F7] p-4 sm:flex-row sm:items-center"
                  >
                    <p className="font-script text-xl text-[#8D3F59]">
                      {personalizeText(currentQuestion.sweetNote)}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex min-h-[44px] shrink-0 items-center rounded-full bg-[#C95B7A] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B44A68] whitespace-nowrap"
                    >
                      {currentIdx + 1 < questions.length
                        ? "Next Question"
                        : "See Your Score"}
                    </button>
                  </motion.div>
                )}
              </div>
            ) : null
          ) : (
            /* Memory Match Game */
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs font-medium text-[#745462]">
                  <span className="tabular-nums">
                    Pairs: {matchedPairsCount} / {totalPairs}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Moves: {moves}</span>
                </div>
                <button
                  type="button"
                  onClick={resetMemoryGame}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D9A7B8]/40 bg-white px-4 py-1.5 text-xs font-medium text-[#745462] transition-colors hover:border-[#C95B7A]/50 hover:text-[#C95B7A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Shuffle</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4">
                {deck.map((card, idx) => {
                  const revealed = card.isFlipped || card.isMatched;
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleFlipMemoryCard(card.uid)}
                      disabled={revealed || isChecking}
                      aria-label={
                        revealed
                          ? `Memory card ${idx + 1}: ${personalizeText(card.caption)}`
                          : `Flip memory card ${idx + 1}`
                      }
                      className={`group relative aspect-square w-full cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B7A] ${
                        card.isMatched
                          ? "border-[#C89B54] ring-2 ring-[#C89B54]/30"
                          : "border-[#D9A7B8]/40"
                      }`}
                    >
                      {revealed ? (
                        <SmartPhoto
                          src={card.src}
                          alt={personalizeText(card.caption)}
                          fallbackLabel="Our Photo"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FDEEF3] via-[#F6EFFA] to-[#FDF3EA] transition-colors group-hover:from-[#FADEE8]">
                          <Heart
                            className="h-6 w-6 text-[#C95B7A]/70 transition-transform group-hover:scale-110"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {memoryWon && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-2xl border border-[#C89B54]/40 bg-[#FFF9F2] p-5 text-center"
                >
                  <p className="font-script text-2xl text-[#8D3F59]">
                    You matched every memory in {moves} moves!
                  </p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
