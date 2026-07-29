import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Eye,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { DrawnCard } from "../engine/deckEngine";
import { spreads } from "../engine/spreadEngine";
import type {
  SpreadType,
  TarotCategory,
} from "../types/tarot";
import "./Reveal.css";

interface RevealProps {
  category: TarotCategory;
  spread: SpreadType;
  cards: DrawnCard[];
  onContinue: () => void;
  onRedraw: () => void;
}

const categoryNames: Record<TarotCategory, string> = {
  love: "Tình duyên",
  career: "Sự nghiệp",
  study: "Học tập",
};

export default function Reveal({
  category,
  spread,
  cards,
  onContinue,
  onRedraw,
}: RevealProps) {
  const [flippedIndexes, setFlippedIndexes] = useState<Set<number>>(
    () => new Set(),
  );

  const positions = spreads[spread];
  const nextIndex = flippedIndexes.size;
  const allFlipped = flippedIndexes.size === cards.length;

  const gridClass = useMemo(() => {
    if (spread === 1) {
      return "mx-auto max-w-xs";
    }

    if (spread === 3) {
      return "md:grid-cols-3";
    }

    return "grid-cols-2 md:grid-cols-4 xl:grid-cols-7";
  }, [spread]);

  const flipCard = (index: number) => {
    if (allFlipped || index !== nextIndex) {
      return;
    }

    setFlippedIndexes((current) => {
      const next = new Set(current);
      next.add(index);
      return next;
    });
  };

  return (
    <main className="mystic-page relative min-h-screen overflow-x-hidden px-4 py-7 text-[#f8f0dc] sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-[-300px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[145px]" />

      <section className="relative z-10 mx-auto max-w-7xl">
        <button
          type="button"
          onClick={onRedraw}
          data-sound="shuffle"
          className="flex items-center gap-2 text-sm text-[#bbb1c5] transition-colors hover:text-[#efd58d]"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại bàn bài
        </button>

        <div className="mt-7 text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/5 px-5 py-2 text-xs uppercase tracking-[0.22em] text-[#d9bc72]">
            <Sparkles className="h-4 w-4" />
            {categoryNames[category]} · {spread} lá
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5"
          >
            <h1 className="reading-title">
              Hãy lật từng lá bài
            </h1>
          </motion.div>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#bdb4c7]">
            Mỗi lá được hé lộ theo đúng vị trí trong trải bài. Hãy bắt đầu từ
            lá số {Math.min(nextIndex + 1, cards.length)}.
          </p>

          <div className="mx-auto mt-4 flex w-fit items-center gap-3 rounded-full border border-white/8 bg-white/4 px-4 py-2 text-xs text-[#cfc5d8]">
            <span>
              Đã lật {flippedIndexes.size}/{cards.length} lá
            </span>
            <span className="h-1 w-1 rounded-full bg-[#d9bc72]" />
            <span>
              {allFlipped ? "Đã sẵn sàng giải nghĩa" : "Lật theo thứ tự"}
            </span>
          </div>
        </div>

        <div className={`mt-9 grid gap-4 ${gridClass}`}>
          {cards.map((item, index) => {
            const isFlipped = flippedIndexes.has(index);
            const isNext = index === nextIndex && !allFlipped;
            const position = positions[index];

            return (
              <motion.article
                key={`${item.card.id}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                className={`reveal-slot rounded-[1.5rem] border p-4 ${
                  isNext
                    ? "border-[#d9bc72]/40 bg-[#d9bc72]/5"
                    : "border-white/8 bg-[#171121]/65"
                }`}
              >
                <div className="min-h-[58px] text-center">
                  <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#a99af0]">
                    Lá {index + 1}
                  </p>
                  <h2 className="mt-1 text-sm font-semibold leading-5 text-[#f2e8d3]">
                    {position?.name ?? "Vị trí trải bài"}
                  </h2>
                </div>

                <button
                  type="button"
                  disabled={!isNext}
                  data-sound="flip"
                  onClick={() => flipCard(index)}
                  aria-label={
                    isFlipped
                      ? `${item.card.vietnameseName} đã được lật`
                      : isNext
                        ? `Lật lá bài số ${index + 1}`
                        : `Hãy lật lá số ${nextIndex + 1} trước`
                  }
                  className={`tarot-flip-scene mx-auto mt-3 block w-full max-w-[180px] ${
                    isNext ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <motion.div
                    className="tarot-flip-card relative aspect-[58/100]"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{
                      duration: 0.82,
                      type: "spring",
                      stiffness: 82,
                      damping: 14,
                    }}
                    whileHover={isNext ? { y: -8, scale: 1.025 } : undefined}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="tarot-flip-face tarot-card-back absolute inset-0 rounded-xl" />

                    <div className="tarot-flip-face tarot-flip-front absolute inset-0 overflow-hidden rounded-xl border border-[#e0c472]/45 bg-[#0f0917] shadow-2xl">
                      <img
                        src={item.card.image}
                        alt={`${item.card.vietnameseName} – ${item.card.name}`}
                        className={`h-full w-full object-cover ${
                          item.orientation === "reversed"
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </div>
                  </motion.div>
                </button>

                <div className="mt-4 min-h-[72px] text-center">
                  {isFlipped ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <h3 className="text-base font-bold leading-5 text-[#fff8e7]">
                        {item.card.vietnameseName}
                      </h3>
                      <p className="mt-1 text-xs text-[#9990a4]">
                        {item.card.name}
                      </p>
                      <span className="mt-2 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] text-[#cbc0d3]">
                        {item.orientation === "upright"
                          ? "Lá xuôi"
                          : "Lá ngược"}
                      </span>
                    </motion.div>
                  ) : (
                    <p
                      className={`text-xs leading-5 ${
                        isNext ? "text-[#d9bc72]" : "text-[#6f6878]"
                      }`}
                    >
                      {isNext
                        ? "Chạm để lật lá này"
                        : "Đang chờ đến lượt"}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-[#d8bd77]/16 bg-[#171121]/72 p-6 text-center backdrop-blur-xl">
          {allFlipped ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <p className="text-sm leading-7 text-[#c8becf]">
                Tất cả các lá đã được hé lộ. Bây giờ hệ thống sẽ giải thích
                từng lá, phân tích mối liên hệ và đưa ra kết luận tổng quát.
              </p>

              <motion.button
                type="button"
                onClick={onContinue}
                data-sound="reveal"
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.97 }}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#e0c472]/35 bg-[#d9bc72]/12 px-7 py-3 text-sm font-semibold text-[#f1d98f] shadow-[0_0_35px_rgba(217,188,114,0.14)] transition hover:bg-[#d9bc72]/18"
              >
                <Eye className="h-5 w-5" />
                Xem phần giải nghĩa
              </motion.button>
            </motion.div>
          ) : (
            <>
              <p className="text-sm leading-7 text-[#9f96a9]">
                Lá đang phát sáng là lá tiếp theo cần được lật.
              </p>

              <button
                type="button"
                onClick={onRedraw}
                data-sound="shuffle"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                Rút lại trải bài
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
