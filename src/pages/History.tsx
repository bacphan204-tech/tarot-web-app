import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  CalendarDays,
  History as HistoryIcon,
  RotateCcw,
  Trash2,
} from "lucide-react";
import type { DrawnCard } from "../engine/deckEngine";
import {
  clearSavedReadings,
  deleteSavedReading,
  getSavedReadings,
  hydrateSavedReading,
} from "../utils/readingPersistence";
import type {
  SavedReading,
} from "../utils/readingPersistence";
import type {
  SpreadType,
  TarotCategory,
} from "../types/tarot";

interface HistoryProps {
  onBack: () => void;
  onOpenReading: (
    category: TarotCategory,
    spread: SpreadType,
    cards: DrawnCard[],
  ) => void;
}

const categoryNames: Record<TarotCategory, string> = {
  love: "Tình duyên",
  career: "Sự nghiệp",
  study: "Học tập",
};

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Không rõ thời gian";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function History({
  onBack,
  onOpenReading,
}: HistoryProps) {
  const [readings, setReadings] = useState<SavedReading[]>(
    () => getSavedReadings(),
  );

  const hydratedReadings = useMemo(
    () =>
      readings.map((saved) => ({
        saved,
        snapshot: hydrateSavedReading(saved),
      })),
    [readings],
  );

  const handleDelete = (id: string) => {
    setReadings(deleteSavedReading(id));
  };

  const handleClear = () => {
    const accepted = window.confirm(
      "Xóa toàn bộ lịch sử trải bài đã lưu trên thiết bị này?",
    );

    if (!accepted) return;

    clearSavedReadings();
    setReadings([]);
  };

  return (
    <main className="mystic-page relative min-h-screen overflow-x-hidden px-4 py-8 text-[#f8f0dc] sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-[-280px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[140px]" />

      <section className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#bbb1c5] transition-colors hover:text-[#efd58d]"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </button>

          {readings.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center gap-2 rounded-full border border-rose-300/15 bg-rose-300/5 px-4 py-2 text-xs text-rose-200 transition hover:bg-rose-300/10"
            >
              <Trash2 className="h-4 w-4" />
              Xóa toàn bộ
            </button>
          )}
        </div>

        <div className="mt-8 text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/5 px-5 py-2 text-xs uppercase tracking-[0.22em] text-[#d9bc72]">
            <HistoryIcon className="h-4 w-4" />
            Lưu trên thiết bị
          </div>

          <h1 className="reading-title mt-5">
            Lịch sử trải bài
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#bdb4c7]">
            Các trải bài được lưu trong trình duyệt hiện tại. Dữ liệu
            không được gửi lên máy chủ.
          </p>
        </div>

        {hydratedReadings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-10 max-w-2xl rounded-[1.75rem] border border-[#d8bd77]/16 bg-[#171121]/72 p-8 text-center backdrop-blur-xl"
          >
            <HistoryIcon className="mx-auto h-10 w-10 text-[#776d82]" />
            <h2 className="mt-4 text-xl font-bold text-[#fff8e7]">
              Chưa có trải bài đã lưu
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#9e95a8]">
              Sau khi xem kết quả, bấm “Lưu lịch sử” để giữ lại
              trải bài trên thiết bị này.
            </p>

            <button
              type="button"
              onClick={onBack}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d9bc72]/25 bg-[#d9bc72]/7 px-6 py-3 text-sm text-[#efd58d] transition hover:bg-[#d9bc72]/12"
            >
              <RotateCcw className="h-4 w-4" />
              Bắt đầu trải bài
            </button>
          </motion.div>
        ) : (
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {hydratedReadings.map(
              ({ saved, snapshot }, index) => (
                <motion.article
                  key={saved.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-[1.75rem] border border-[#d8bd77]/16 bg-[#171121]/76 p-5 shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#a99af0]">
                        {categoryNames[saved.category]} ·{" "}
                        {saved.spread} lá
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-xs text-[#8f8799]">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(saved.createdAt)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(saved.id)}
                      aria-label="Xóa trải bài này"
                      className="rounded-full border border-white/8 bg-white/4 p-2 text-[#8f8799] transition hover:border-rose-300/20 hover:bg-rose-300/7 hover:text-rose-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {snapshot ? (
                    <>
                      <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
                        {snapshot.cards.map(
                          ({ card, orientation }) => (
                            <div
                              key={`${saved.id}-${card.id}`}
                              className="shrink-0"
                            >
                              <div className="tarot-face-frame h-32 w-[74px] overflow-hidden rounded-lg">
                                <img
                                  src={card.image}
                                  alt={card.vietnameseName}
                                  loading="lazy"
                                  className={`h-full w-full object-cover ${
                                    orientation === "reversed"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                />
                              </div>
                              <p className="mt-2 w-[74px] truncate text-center text-[0.68rem] text-[#c8becf]">
                                {card.vietnameseName}
                              </p>
                            </div>
                          ),
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onOpenReading(
                            snapshot.category,
                            snapshot.spread,
                            snapshot.cards,
                          )
                        }
                        className="mt-5 w-full rounded-full border border-[#d9bc72]/25 bg-[#d9bc72]/7 px-5 py-3 text-sm font-semibold text-[#efd58d] transition hover:bg-[#d9bc72]/12"
                      >
                        Mở lại kết quả
                      </button>
                    </>
                  ) : (
                    <p className="mt-5 rounded-2xl border border-rose-300/12 bg-rose-300/5 p-4 text-sm leading-6 text-rose-200">
                      Trải bài này không còn tương thích với dữ liệu
                      hiện tại.
                    </p>
                  )}
                </motion.article>
              ),
            )}
          </div>
        )}
      </section>
    </main>
  );
}
