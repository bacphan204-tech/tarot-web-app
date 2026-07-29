import { motion } from "motion/react";
import { ArrowLeft, Layers3, Sparkles } from "lucide-react";
import type {
  SpreadType,
  TarotCategory,
} from "../types/tarot";

interface SpreadSelectionProps {
  category: TarotCategory;
  onSelectSpread: (spread: SpreadType) => void;
  onBack: () => void;
}

const categoryNames: Record<TarotCategory, string> = {
  love: "Tình duyên",
  career: "Sự nghiệp",
  study: "Học tập",
};

const spreads: Array<{
  count: SpreadType;
  title: string;
  subtitle: string;
  description: string;
  positions: string;
}> = [
  {
    count: 1,
    title: "Một lá",
    subtitle: "Thông điệp nhanh",
    description:
      "Một góc nhìn cô đọng về điều quan trọng nhất bạn cần nhận ra lúc này.",
    positions: "Năng lượng hiện tại",
  },
  {
    count: 3,
    title: "Ba lá",
    subtitle: "Hành trình và xu hướng",
    description:
      "Giải thích từng lá và kết nối chúng thành diễn biến của vấn đề.",
    positions: "Quá khứ · Hiện tại · Tương lai",
  },
  {
    count: 7,
    title: "Bảy lá",
    subtitle: "Trải bài chuyên sâu",
    description:
      "Phân tích vấn đề, trở ngại, yếu tố ẩn, lời khuyên và xu hướng kết quả.",
    positions: "Toàn cảnh · Trở ngại · Lời khuyên · Kết quả",
  },
];

function CardSymbols({ count }: { count: SpreadType }) {
  const visibleCount = count === 7 ? 5 : count;

  return (
    <div className="relative flex h-28 items-center justify-center">
      {Array.from({ length: visibleCount }).map((_, index) => {
        const center = (visibleCount - 1) / 2;
        const offset = index - center;

        return (
          <motion.div
            key={index}
            className="tarot-mini-card absolute h-20 w-12 rounded-md"
            style={{ zIndex: index + 1 }}
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: 1,
              x: offset * 23,
              y: Math.abs(offset) * 4,
              rotate: offset * 7,
            }}
            transition={{
              delay: 0.1 + index * 0.07,
              type: "spring",
              stiffness: 160,
            }}
          />
        );
      })}
    </div>
  );
}

export default function SpreadSelection({
  category,
  onSelectSpread,
  onBack,
}: SpreadSelectionProps) {
  return (
    <main className="mystic-page relative min-h-screen overflow-hidden px-5 py-8 text-[#f8f0dc]">
      <div className="absolute left-1/2 top-[-320px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-[#6c42c2]/15 blur-[150px]" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center">
        <motion.button
          type="button"
          onClick={onBack}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ x: -4 }}
          className="mb-10 flex w-fit items-center gap-2 text-sm text-[#bcb2c6] transition-colors hover:text-[#f2d78d]"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại chọn chủ đề
        </motion.button>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/5 px-5 py-2 text-xs uppercase tracking-[0.25em] text-[#d9bc72]"
          >
            <Sparkles className="h-4 w-4" />
            {categoryNames[category]}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="gold-text mt-6 font-serif text-4xl font-semibold sm:text-6xl"
          >
            Bạn muốn rút bao nhiêu lá?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#bdb4c7] sm:text-base"
          >
            Số lượng lá quyết định mức độ chi tiết của trải bài và cách thông
            điệp được phân tích.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {spreads.map((spread, index) => (
            <motion.button
              key={spread.count}
              type="button"
              onClick={() => onSelectSpread(spread.count)}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.12 }}
              whileHover={{ y: -8, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-[2rem] border border-[#d8bd77]/20 bg-[#171121]/75 p-6 text-left shadow-2xl backdrop-blur-xl"
            >
              <div className="absolute left-1/2 top-10 h-32 w-44 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[60px] transition-all duration-500 group-hover:bg-[#d9bc72]/10" />

              <CardSymbols count={spread.count} />

              <div className="relative border-t border-white/5 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.23em] text-[#d9bc72]">
                      {spread.subtitle}
                    </p>

                    <h2 className="mt-2 font-serif text-3xl font-semibold text-[#fff8e7]">
                      {spread.title}
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/5">
                    <Layers3 className="h-5 w-5 text-[#d9bc72]" />
                  </div>
                </div>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[#bdb3c8]">
                  {spread.description}
                </p>

                <p className="mt-4 border-t border-white/5 pt-4 text-xs leading-6 text-[#877e91]">
                  {spread.positions}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </main>
  );
}