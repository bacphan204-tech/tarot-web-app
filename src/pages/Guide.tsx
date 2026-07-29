import { motion } from "motion/react";
import {
  ArrowLeft,
  BookOpen,
  Brain,
  CheckCircle2,
  Eye,
  Hand,
  HeartHandshake,
  Layers3,
  LockKeyhole,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface GuideProps {
  onBack: () => void;
  onStart: () => void;
}

interface GuideSection {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

const guideSections: GuideSection[] = [
  {
    title: "Chọn điều đang quan tâm",
    description:
      "Bắt đầu với một chủ đề rõ ràng: tình duyên, sự nghiệp hoặc học tập. Hãy nghĩ về hoàn cảnh hiện tại thay vì cố ép lá bài trả lời một kết quả duy nhất.",
    icon: Brain,
    accent: "#a99af0",
  },
  {
    title: "Chọn kiểu trải bài",
    description:
      "Một lá phù hợp với thông điệp ngắn. Ba lá cho góc nhìn quá khứ – hiện tại – xu hướng tương lai. Bảy lá đi sâu hơn vào trở ngại, điều ẩn giấu, lời khuyên và kết quả có thể xảy ra.",
    icon: Layers3,
    accent: "#d9bc72",
  },
  {
    title: "Xáo và tự chọn lá",
    description:
      "Hệ thống xáo đủ 78 lá và không để trùng bài. Bạn tự chọn từng lá theo cảm nhận, sau đó lật chúng theo đúng thứ tự của trải bài.",
    icon: Hand,
    accent: "#f09ab3",
  },
  {
    title: "Đọc và chiêm nghiệm",
    description:
      "Kết quả gồm ý nghĩa từng lá, vị trí, chiều xuôi hoặc ngược, mối liên hệ giữa các lá và kết luận tổng quát. Hãy xem đây là một góc nhìn để suy ngẫm.",
    icon: Eye,
    accent: "#9fddc0",
  },
];

const spreads = [
  {
    count: "1 lá",
    title: "Thông điệp hiện tại",
    description:
      "Dành cho câu hỏi đơn giản hoặc khi bạn cần một lời nhắc ngắn gọn.",
  },
  {
    count: "3 lá",
    title: "Quá khứ – Hiện tại – Xu hướng",
    description:
      "Giúp nhìn lại nguyên nhân, trạng thái đang diễn ra và hướng phát triển tiếp theo.",
  },
  {
    count: "7 lá",
    title: "Trải bài chuyên sâu",
    description:
      "Phân tích tình trạng, ảnh hưởng cũ, trở ngại, mong muốn, điều ẩn giấu, lời khuyên và xu hướng kết quả.",
  },
];

export default function Guide({
  onBack,
  onStart,
}: GuideProps) {
  return (
    <main className="mystic-page relative min-h-screen overflow-x-hidden px-4 py-8 text-[#f8f0dc] sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-[-300px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[145px]" />
      <div className="pointer-events-none absolute bottom-[-260px] right-[-180px] h-[520px] w-[520px] rounded-full bg-blue-700/10 blur-[145px]" />

      <section className="relative z-10 mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-[#bbb1c5] transition-colors hover:text-[#efd58d]"
        >
          <ArrowLeft className="h-4 w-4" />
          Về trang chủ
        </button>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-8 max-w-3xl text-center"
        >
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/5 px-5 py-2 text-xs uppercase tracking-[0.22em] text-[#d9bc72]">
            <BookOpen className="h-4 w-4" />
            Hướng dẫn sử dụng
          </div>

          <h1 className="reading-title mt-5">
            Hiểu cách trải bài hoạt động
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#bdb4c7] sm:text-base">
            Không cần biết Tarot từ trước. Bạn chỉ cần chọn chủ đề,
            chọn số lá, tự rút bài và đọc phần giải nghĩa theo từng
            vị trí.
          </p>
        </motion.header>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {guideSections.map((section, index) => {
            const Icon = section.icon;

            return (
              <motion.article
                key={section.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[1.75rem] border border-[#d8bd77]/16 bg-[#171121]/72 p-6 shadow-2xl backdrop-blur-xl"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-black/20"
                  style={{
                    color: section.accent,
                    borderColor: `${section.accent}44`,
                  }}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-[#fff8e7]">
                  {index + 1}. {section.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#bdb3c8]">
                  {section.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36 }}
          className="mt-8 rounded-[1.75rem] border border-[#d8bd77]/16 bg-[#171121]/72 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          <div className="flex items-center gap-3">
            <Layers3 className="h-6 w-6 text-[#d9bc72]" />
            <h2 className="text-2xl font-bold text-[#fff8e7]">
              Chọn bao nhiêu lá?
            </h2>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {spreads.map((spread) => (
              <article
                key={spread.count}
                className="rounded-2xl border border-white/8 bg-white/4 p-5"
              >
                <span className="inline-flex rounded-full border border-[#a99af0]/20 bg-[#a99af0]/7 px-3 py-1 text-xs font-semibold text-[#c9bfff]">
                  {spread.count}
                </span>
                <h3 className="mt-4 font-bold text-[#fff8e7]">
                  {spread.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#aaa1b4]">
                  {spread.description}
                </p>
              </article>
            ))}
          </div>
        </motion.section>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.44 }}
            className="rounded-[1.75rem] border border-emerald-300/12 bg-emerald-300/5 p-6"
          >
            <div className="flex items-center gap-3">
              <HeartHandshake className="h-6 w-6 text-emerald-200" />
              <h2 className="text-xl font-bold text-[#fff8e7]">
                Cách đặt câu hỏi phù hợp
              </h2>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-7 text-[#bdc9c2]">
              <p className="flex gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-200" />
                Hỏi về điều bạn có thể quan sát, cân nhắc hoặc chủ động
                thay đổi.
              </p>
              <p className="flex gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-200" />
                Tập trung vào một chủ đề tại một thời điểm để kết quả
                dễ hiểu hơn.
              </p>
              <p className="flex gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-200" />
                Xem xu hướng tương lai là khả năng có thể thay đổi, không
                phải kết quả đã được định sẵn.
              </p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52 }}
            className="rounded-[1.75rem] border border-amber-300/12 bg-amber-300/5 p-6"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-[#efd58d]" />
              <h2 className="text-xl font-bold text-[#fff8e7]">
                Giới hạn và lưu ý
              </h2>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-7 text-[#c9c0aa]">
              <p className="flex gap-3">
                <Scale className="mt-1 h-4 w-4 shrink-0 text-[#efd58d]" />
                Tarot không thay thế lời khuyên y tế, tâm lý, pháp lý hoặc
                tài chính chuyên nghiệp.
              </p>
              <p className="flex gap-3">
                <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#efd58d]" />
                Kết quả nhằm hỗ trợ chiêm nghiệm và giải trí, không bảo đảm
                một sự kiện sẽ xảy ra.
              </p>
              <p className="flex gap-3">
                <LockKeyhole className="mt-1 h-4 w-4 shrink-0 text-[#efd58d]" />
                Lịch sử chỉ được lưu trong trình duyệt của thiết bị, không
                được gửi lên máy chủ.
              </p>
            </div>
          </motion.section>
        </div>

        <motion.section
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.58 }}
          className="mt-8 rounded-[1.75rem] border border-[#d9bc72]/18 bg-[#d9bc72]/5 p-7 text-center"
        >
          <Sparkles className="mx-auto h-7 w-7 text-[#d9bc72]" />
          <h2 className="mt-4 text-xl font-bold text-[#fff8e7]">
            Đã sẵn sàng bắt đầu?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#bdb4c7]">
            Hãy giữ tâm trí thoải mái, tập trung vào điều đang quan tâm
            và chọn chủ đề phù hợp nhất.
          </p>

          <button
            type="button"
            onClick={onStart}
            data-sound="reveal"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d9bc72]/30 bg-[#d9bc72]/10 px-7 py-3 text-sm font-semibold text-[#efd58d] transition hover:bg-[#d9bc72]/16"
          >
            <Sparkles className="h-4 w-4" />
            Bắt đầu trải bài
          </button>
        </motion.section>
      </section>
    </main>
  );
}
