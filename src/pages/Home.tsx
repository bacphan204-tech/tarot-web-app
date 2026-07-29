import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  Heart,
  History,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TarotCategory } from "../types/tarot";

interface HomeProps {
  onSelectCategory: (category: TarotCategory) => void;
  onOpenHistory: () => void;
  onOpenGuide: () => void;
}

interface CategoryOption {
  id: TarotCategory;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
}

const categoryOptions: CategoryOption[] = [
  {
    id: "love",
    title: "Tình duyên",
    subtitle: "Love & Relationships",
    description:
      "Khám phá cảm xúc, sự kết nối và những điều đang diễn ra trong chuyện tình cảm.",
    icon: Heart,
    accent: "#f09ab3",
    glow: "rgba(240, 154, 179, 0.22)",
  },
  {
    id: "career",
    title: "Sự nghiệp",
    subtitle: "Career & Direction",
    description:
      "Nhìn rõ cơ hội, trở ngại và con đường phát triển trong công việc.",
    icon: BriefcaseBusiness,
    accent: "#d9b968",
    glow: "rgba(217, 185, 104, 0.22)",
  },
  {
    id: "study",
    title: "Học tập",
    subtitle: "Study & Growth",
    description:
      "Tìm kiếm định hướng, động lực và thông điệp cho hành trình học tập.",
    icon: GraduationCap,
    accent: "#a99af0",
    glow: "rgba(169, 154, 240, 0.22)",
  },
];

const stars = [
  { left: "7%", top: "15%", delay: 0 },
  { left: "15%", top: "72%", delay: 1.1 },
  { left: "26%", top: "9%", delay: 0.6 },
  { left: "73%", top: "13%", delay: 1.7 },
  { left: "88%", top: "32%", delay: 0.3 },
  { left: "93%", top: "77%", delay: 1.3 },
  { left: "61%", top: "84%", delay: 0.8 },
  { left: "39%", top: "90%", delay: 1.9 },
];

export default function Home({
  onSelectCategory,
  onOpenHistory,
  onOpenGuide,
}: HomeProps) {
  return (
    <main className="mystic-page relative min-h-screen overflow-x-hidden px-4 py-8 text-[#f8f0dc] sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-[-260px] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[-250px] left-[-160px] h-[500px] w-[500px] rounded-full bg-blue-700/10 blur-[140px]" />

      {stars.map((star, index) => (
        <motion.span
          key={index}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 h-1 w-1 rounded-full bg-[#f8df9b]"
          style={{ left: star.left, top: star.top }}
          animate={{
            opacity: [0.18, 0.95, 0.18],
            scale: [0.7, 1.5, 0.7],
          }}
          transition={{
            duration: 3.2,
            delay: star.delay,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      ))}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-start pt-4 lg:justify-center lg:pt-0">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 flex items-center gap-3 text-[#d9bc72]"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d9bc72] sm:w-10" />
          <Sparkles className="h-4 w-4" />
          <span className="text-[0.68rem] uppercase tracking-[0.36em] sm:text-xs sm:tracking-[0.45em]">
            Tarot Reading
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d9bc72] sm:w-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="w-full"
        >
          <h1 className="vi-title mx-auto max-w-5xl text-center">
            Bạn muốn xem điều gì?
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-5 max-w-2xl text-center text-sm leading-7 text-[#cfc6d9] sm:text-base"
        >
          Hãy chọn điều đang khiến bạn suy nghĩ nhiều nhất. Những lá bài sẽ
          mang đến một góc nhìn, thông điệp hoặc lời nhắc dành cho bạn.
        </motion.p>

        <div className="mt-8 grid w-full gap-5 md:grid-cols-3 lg:mt-10">
          {categoryOptions.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.button
                key={category.id}
                type="button"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.25 + index * 0.12,
                }}
                whileHover={{ y: -9, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectCategory(category.id)}
                className="group relative min-h-64 overflow-hidden rounded-[2rem] border border-[#d8bd77]/20 bg-[#171121]/75 p-6 text-left shadow-2xl backdrop-blur-xl sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-60 blur-[80px] transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: category.glow }}
                />

                <div className="pointer-events-none absolute inset-[7px] rounded-[1.65rem] border border-white/5" />

                <div
                  className="relative flex h-14 w-14 items-center justify-center rounded-2xl border bg-black/20"
                  style={{
                    color: category.accent,
                    borderColor: `${category.accent}55`,
                    boxShadow: `0 0 35px ${category.glow}`,
                  }}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.6} />
                </div>

                <div className="relative mt-7">
                  <p
                    className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.24em]"
                    style={{ color: category.accent }}
                  >
                    {category.subtitle}
                  </p>

                  <h2 className="category-title mt-3">
                    {category.title}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-[#bdb3c8]">
                    {category.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-6 right-7 text-xl text-[#d9bc72] opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                >
                  →
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.72 }}
          className="mt-7 flex flex-wrap justify-center gap-3"
        >
          <button
            type="button"
            onClick={onOpenGuide}
            className="flex items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/6 px-6 py-3 text-sm text-[#efd58d] transition hover:bg-[#d9bc72]/11"
          >
            <BookOpen className="h-4 w-4" />
            Hướng dẫn sử dụng
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-[#c9c0d0] transition hover:border-[#d9bc72]/20 hover:bg-[#d9bc72]/7 hover:text-[#efd58d]"
          >
            <History className="h-4 w-4" />
            Xem lịch sử trải bài
          </button>
        </motion.div>

        <p className="mt-6 text-center text-xs leading-6 text-[#887f91] lg:mt-8">
          Tarot mang tính chất chiêm nghiệm và giải trí, không thay thế lời
          khuyên chuyên môn.
        </p>
      </section>
    </main>
  );
}
