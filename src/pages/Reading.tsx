import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Eye,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { tarotCards } from "../data/tarotData";
import {
  drawCards,
  shuffleDeck,
} from "../engine/deckEngine";
import type { DrawnCard } from "../engine/deckEngine";
import type {
  SpreadType,
  TarotCategory,
} from "../types/tarot";

interface ReadingProps {
  category: TarotCategory;
  spread: SpreadType;
  onBack: () => void;
  onRestart: () => void;
  onComplete: (cards: DrawnCard[]) => void;
}

type ReadingPhase = "ready" | "shuffling" | "choosing" | "complete";

const categoryNames: Record<TarotCategory, string> = {
  love: "Tình duyên",
  career: "Sự nghiệp",
  study: "Học tập",
};

export default function Reading({
  category,
  spread,
  onBack,
  onRestart,
  onComplete,
}: ReadingProps) {
  const [phase, setPhase] = useState<ReadingPhase>("ready");
  const [deck, setDeck] = useState(() => [...tarotCards]);
  const [selectedCards, setSelectedCards] = useState<DrawnCard[]>([]);

  useEffect(() => {
    if (phase !== "shuffling") {
      return;
    }

    const timer = window.setTimeout(() => {
      setPhase("choosing");
    }, 1350);

    return () => window.clearTimeout(timer);
  }, [phase]);

  const selectedIds = useMemo(
    () => new Set(selectedCards.map((item) => item.card.id)),
    [selectedCards],
  );

  const startShuffle = () => {
    setSelectedCards([]);
    setDeck(shuffleDeck(tarotCards));
    setPhase("shuffling");
  };

  const resetSelection = () => {
    setSelectedCards([]);
    setDeck(shuffleDeck(tarotCards));
    setPhase("choosing");
  };

  const selectCard = (cardId: string) => {
    if (phase !== "choosing" || selectedIds.has(cardId)) {
      return;
    }

    const card = deck.find((item) => item.id === cardId);

    if (!card) {
      return;
    }

    const [drawnCard] = drawCards([card], 1);

    if (!drawnCard) {
      return;
    }

    const nextCards = [...selectedCards, drawnCard];
    setSelectedCards(nextCards);

    if (nextCards.length === spread) {
      setPhase("complete");
    }
  };

  const instruction =
    phase === "ready"
      ? "Hãy tập trung vào điều bạn đang muốn tìm lời giải đáp."
      : phase === "shuffling"
        ? "Bộ bài đang được xáo..."
        : phase === "choosing"
          ? `Hãy chọn ${spread - selectedCards.length} lá nữa.`
          : "Bạn đã chọn đủ các lá bài.";

  return (
    <main className="mystic-page relative min-h-screen overflow-x-hidden px-4 py-5 text-[#f8f0dc] sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-[-320px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[145px]" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#bbb1c5] transition-colors hover:text-[#efd58d]"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại chọn số lá
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-2 text-sm text-[#8f8799] transition-colors hover:text-[#d5cbdc]"
          >
            <RotateCcw className="h-4 w-4" />
            Chọn lại chủ đề
          </button>
        </div>

        <div className="mt-4 text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/5 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-[#d9bc72] sm:px-5 sm:py-2 sm:text-xs">
            <Sparkles className="h-4 w-4" />
            {categoryNames[category]} · {spread} lá
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3"
          >
            <h1 className="reading-title">
              Lắng nghe điều những lá bài muốn nói
            </h1>
          </motion.div>

          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[#bdb4c7]">
            {instruction}
          </p>
        </div>

        {(phase === "choosing" || phase === "complete") && (
          <div className="mt-3">
            <div className="mx-auto flex min-h-[90px] max-w-3xl items-center justify-center gap-2 overflow-x-auto rounded-2xl border border-white/7 bg-black/10 px-3 py-2 sm:min-h-[112px] sm:gap-3">
              {Array.from({ length: spread }).map((_, index) => {
                const selected = selectedCards[index];

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative shrink-0"
                  >
                    {selected ? (
                      <div className="tarot-card-back h-[76px] w-[46px] rounded-md sm:h-[98px] sm:w-[59px]">
                        <span className="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#ead691]/45 bg-[#21142d] text-[0.68rem] font-bold text-[#efd98c]">
                          {index + 1}
                        </span>
                      </div>
                    ) : (
                      <div className="flex h-[76px] w-[46px] items-center justify-center rounded-md border border-dashed border-white/14 bg-white/[0.025] text-xs text-[#6f6878] sm:h-[98px] sm:w-[59px]">
                        {index + 1}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mx-auto mt-2 flex w-fit items-center gap-3 text-xs text-[#a89fad]">
              <span>
                Đã chọn {selectedCards.length}/{spread} lá
              </span>
              <span className="h-1 w-1 rounded-full bg-[#d9bc72]" />
              <span>Không có lá trùng nhau</span>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-1 items-center justify-center">
          {phase === "ready" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-8"
            >
              <div className="relative h-52 w-36 sm:h-60 sm:w-40">
                {Array.from({ length: 8 }).map((_, index) => (
                  <motion.div
                    key={index}
                    className="tarot-card-back absolute inset-0 rounded-xl"
                    style={{ zIndex: index + 1 }}
                    animate={{
                      x: index * 1.4,
                      y: index * -1.4,
                      rotate: (index - 3.5) * 0.42,
                    }}
                  />
                ))}
              </div>

              <motion.button
                type="button"
                onClick={startShuffle}
                data-sound="shuffle"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 flex items-center gap-3 rounded-full border border-[#e0c472]/35 bg-[#d9bc72]/10 px-7 py-3.5 text-sm font-semibold text-[#f1d98f] shadow-[0_0_35px_rgba(217,188,114,0.12)] transition hover:bg-[#d9bc72]/15"
              >
                <Shuffle className="h-5 w-5" />
                Xáo bộ bài
              </motion.button>
            </motion.div>
          )}

          {phase === "shuffling" && (
            <div className="relative h-60 w-64">
              {Array.from({ length: 14 }).map((_, index) => (
                <motion.div
                  key={index}
                  className="tarot-card-back absolute left-1/2 top-1/2 h-44 w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl"
                  style={{ zIndex: index + 1 }}
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{
                    x: [
                      0,
                      index % 2 === 0 ? -76 : 76,
                      index % 3 === 0 ? 54 : -54,
                      0,
                    ],
                    y: [0, -25, 25, 0],
                    rotate: [
                      0,
                      index % 2 === 0 ? -13 : 13,
                      index % 3 === 0 ? 9 : -9,
                      0,
                    ],
                  }}
                  transition={{
                    duration: 1.18,
                    delay: index * 0.018,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          )}

          {(phase === "choosing" || phase === "complete") && (
            <div className="w-full rounded-[1.75rem] border border-[#d8bd77]/12 bg-[#100a18]/55 p-3 shadow-2xl backdrop-blur-sm sm:p-4">
              <p className="mb-3 text-center text-xs leading-5 text-[#8f8799]">
                78 lá được sắp trên bàn. Trên màn hình hẹp, kéo ngang để xem toàn bộ.
              </p>

              <div className="tarot-deck-scroll">
                <div className="tarot-deck-grid">
                  {deck.map((card, index) => {
                    const isSelected = selectedIds.has(card.id);

                    return (
                      <motion.button
                        key={card.id}
                        type="button"
                        aria-label={
                          isSelected
                            ? "Lá bài đã được chọn"
                            : `Chọn lá bài ${index + 1}`
                        }
                        disabled={phase !== "choosing" || isSelected}
                        data-sound="draw"
                        onClick={(event) => {
                          event.currentTarget.blur();
                          selectCard(card.id);
                        }}
                        className={`tarot-grid-card tarot-card-back ${
                          isSelected ? "tarot-grid-card-selected" : ""
                        }`}
                        initial={{ opacity: 0, scale: 0.75, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        /*
                          Không dịch chuyển hoặc phóng to lá khi hover.
                          Nếu lá di chuyển khỏi con trỏ, trình duyệt sẽ chuyển
                          hover sang lá bên cạnh rồi quay lại, tạo vòng lặp
                          nhấp nháy và khiến click chọn nhầm lá.
                        */
                        transition={{
                          duration: 0.22,
                          delay: Math.min(index * 0.004, 0.3),
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex min-h-14 flex-wrap items-center justify-center gap-3 pb-2">
          {phase === "choosing" && selectedCards.length > 0 && (
            <button
              type="button"
              onClick={resetSelection}
              data-sound="shuffle"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10"
            >
              Chọn lại từ đầu
            </button>
          )}

          {phase === "complete" && (
            <>
              <button
                type="button"
                onClick={resetSelection}
                data-sound="shuffle"
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10"
              >
                Chọn lại
              </button>

              <motion.button
                type="button"
                onClick={() => onComplete(selectedCards)}
                data-sound="reveal"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 rounded-full border border-[#e0c472]/35 bg-[#d9bc72]/12 px-7 py-3 text-sm font-semibold text-[#f1d98f] shadow-[0_0_35px_rgba(217,188,114,0.14)] transition hover:bg-[#d9bc72]/18"
              >
                <Eye className="h-5 w-5" />
                Lật và xem các lá bài
              </motion.button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
