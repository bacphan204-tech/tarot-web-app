import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenText,
  ChevronDown,
  CircleCheckBig,
  Check,
  ClipboardCopy,
  Download,
  Home,
  ImageOff,
  Lightbulb,
  Link2,
  MessageCircleHeart,
  RotateCcw,
  Save,
  Share2,
  Sparkles,
  History,
} from "lucide-react";
import type { DrawnCard } from "../engine/deckEngine";
import {
  interpretReading,
} from "../engine/interpretationEngine";
import type {
  MeaningTone,
} from "../data/tarotMeanings";
import type {
  SpreadType,
  TarotCategory,
} from "../types/tarot";
import {
  saveReading,
} from "../utils/readingPersistence";
import {
  buildReadingShareText,
  copyTextToClipboard,
  createReadingShareUrl,
  downloadReadingImage,
  shareReading,
} from "../utils/readingShare";

interface ResultProps {
  category: TarotCategory;
  spread: SpreadType;
  cards: DrawnCard[];
  onRedraw: () => void;
  onHome: () => void;
  onOpenHistory: () => void;
}

interface CardImageProps {
  item: DrawnCard;
}

const categoryNames: Record<TarotCategory, string> = {
  love: "Tình duyên",
  career: "Sự nghiệp",
  study: "Học tập",
};

const toneLabels: Record<MeaningTone, string> = {
  positive: "Năng lượng thuận lợi",
  balanced: "Năng lượng cân bằng",
  challenging: "Năng lượng cần thận trọng",
};

const toneClasses: Record<MeaningTone, string> = {
  positive:
    "border-emerald-300/20 bg-emerald-300/5 text-emerald-200",
  balanced:
    "border-[#d9bc72]/20 bg-[#d9bc72]/5 text-[#ead48e]",
  challenging:
    "border-rose-300/20 bg-rose-300/5 text-rose-200",
};

const sectionClasses = {
  default: "border-white/8 bg-[#171121]/72",
  violet: "border-[#a99af0]/18 bg-[#a99af0]/[0.045]",
  gold: "border-[#d9bc72]/18 bg-[#d9bc72]/[0.045]",
  caution: "border-rose-300/15 bg-rose-300/[0.035]",
} as const;

function CardImage({ item }: CardImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#171121] px-3 text-center text-[#8f8799]">
        <ImageOff className="h-6 w-6" />
        <span className="text-[0.68rem] leading-4">
          Chưa tìm thấy ảnh
        </span>
      </div>
    );
  }

  return (
    <img
      src={item.card.image}
      alt={`${item.card.vietnameseName} – ${item.card.name}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${
        item.orientation === "reversed" ? "rotate-180" : ""
      }`}
    />
  );
}

export default function Result({
  category,
  spread,
  cards,
  onRedraw,
  onHome,
  onOpenHistory,
}: ResultProps) {
  const reading = useMemo(
    () => interpretReading(cards, category, spread),
    [cards, category, spread],
  );
  const [actionMessage, setActionMessage] = useState("");
  const [isWorking, setIsWorking] = useState(false);
  const [saved, setSaved] = useState(false);

  const shareUrl = useMemo(
    () => createReadingShareUrl(category, spread, cards),
    [category, spread, cards],
  );

  const shareText = useMemo(
    () =>
      buildReadingShareText(
        category,
        spread,
        reading,
        shareUrl,
      ),
    [category, spread, reading, shareUrl],
  );

  const showMessage = (message: string) => {
    setActionMessage(message);

    window.setTimeout(() => {
      setActionMessage("");
    }, 3_200);
  };

  const handleSave = () => {
    saveReading({ category, spread, cards });
    setSaved(true);
    showMessage("Đã lưu trải bài vào thiết bị.");
  };

  const handleCopy = async () => {
    setIsWorking(true);

    try {
      await copyTextToClipboard(shareText);
      showMessage("Đã sao chép nội dung và đường dẫn.");
    } catch {
      showMessage("Không thể sao chép. Hãy thử lại.");
    } finally {
      setIsWorking(false);
    }
  };

  const handleShare = async () => {
    setIsWorking(true);

    try {
      const result = await shareReading(
        "Trải bài Tarot của tôi",
        shareText,
        shareUrl,
      );

      showMessage(
        result === "shared"
          ? "Đã mở bảng chia sẻ."
          : "Thiết bị không hỗ trợ chia sẻ trực tiếp. Đường dẫn đã được sao chép.",
      );
    } catch (error) {
      if (
        error instanceof DOMException &&
        error.name === "AbortError"
      ) {
        setIsWorking(false);
        return;
      }

      showMessage("Không thể chia sẻ trải bài.");
    } finally {
      setIsWorking(false);
    }
  };

  const handleCopyLink = async () => {
    setIsWorking(true);

    try {
      await copyTextToClipboard(shareUrl);
      showMessage("Đã sao chép đường dẫn mở lại trải bài.");
    } catch {
      showMessage("Không thể sao chép đường dẫn.");
    } finally {
      setIsWorking(false);
    }
  };

  const handleDownloadImage = async () => {
    setIsWorking(true);
    showMessage("Đang tạo ảnh kết quả...");

    try {
      await downloadReadingImage(category, spread, reading);
      showMessage("Đã tải ảnh kết quả PNG.");
    } catch {
      showMessage("Không thể tạo ảnh kết quả.");
    } finally {
      setIsWorking(false);
    }
  };

  return (
    <main className="mystic-page relative min-h-screen overflow-x-hidden px-4 py-8 text-[#f8f0dc] sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-[-300px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[145px]" />

      <section className="relative z-10 mx-auto max-w-7xl">
        <button
          type="button"
          onClick={onRedraw}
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
              Thông điệp từ trải bài của bạn
            </h1>
          </motion.div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-8 max-w-5xl rounded-[1.75rem] border border-[#d8bd77]/18 bg-[#171121]/78 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#a99af0]">
                {reading.depthLabel}
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-9 text-[#fff8e7] sm:text-3xl">
                {reading.headline}
              </h2>
            </div>

            <span
              className={`rounded-full border px-4 py-2 text-xs font-semibold ${toneClasses[reading.overallTone]}`}
            >
              {toneLabels[reading.overallTone]}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-[#d9bc72]/12 bg-[#d9bc72]/[0.035] p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#d9bc72]">
                Dấu ấn năng lượng
              </p>
              <p className="mt-3 text-sm leading-7 text-[#cfc4d5]">
                {reading.energyInsight}
              </p>
            </div>

            <div className="rounded-2xl border border-white/7 bg-black/10 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#9f95aa]">
                Mức độ tin cậy của lời đọc
              </p>
              <p className="mt-3 text-sm leading-7 text-[#afa5ba]">
                {reading.confidenceNote}
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-5 max-w-5xl rounded-[1.75rem] border border-white/8 bg-[#171121]/65 p-5 backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#a99af0]">
                Lưu và chia sẻ
              </p>
              <p className="mt-2 text-sm leading-6 text-[#a9a0b3]">
                Lưu trên thiết bị, sao chép, chia sẻ đường dẫn hoặc tải ảnh PNG.
              </p>
            </div>

            {actionMessage && (
              <div
                aria-live="polite"
                className="flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/5 px-4 py-2 text-xs text-emerald-200"
              >
                <Check className="h-4 w-4" />
                {actionMessage}
              </div>
            )}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={isWorking}
              className="flex items-center justify-center gap-2 rounded-full border border-[#d9bc72]/25 bg-[#d9bc72]/7 px-5 py-3 text-sm text-[#efd58d] transition hover:bg-[#d9bc72]/12 disabled:opacity-50"
            >
              {saved ? (
                <Check className="h-4 w-4" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saved ? "Đã lưu lịch sử" : "Lưu lịch sử"}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              disabled={isWorking}
              className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10 disabled:opacity-50"
            >
              <ClipboardCopy className="h-4 w-4" />
              Sao chép nội dung
            </button>

            <button
              type="button"
              onClick={handleShare}
              disabled={isWorking}
              className="flex items-center justify-center gap-2 rounded-full border border-[#a99af0]/20 bg-[#a99af0]/7 px-5 py-3 text-sm text-[#c9bfff] transition hover:bg-[#a99af0]/12 disabled:opacity-50"
            >
              <Share2 className="h-4 w-4" />
              Chia sẻ
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              disabled={isWorking}
              className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10 disabled:opacity-50"
            >
              <Link2 className="h-4 w-4" />
              Sao chép đường dẫn
            </button>

            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={isWorking}
              className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              Tải ảnh PNG
            </button>

            <button
              type="button"
              onClick={onOpenHistory}
              disabled={isWorking}
              className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10 disabled:opacity-50"
            >
              <History className="h-4 w-4" />
              Mở lịch sử
            </button>
          </div>

          <p className="mt-4 text-center text-[0.68rem] leading-5 text-[#756d7f]">
            Lịch sử được lưu bằng localStorage trong trình duyệt. Xóa dữ liệu
            trình duyệt sẽ xóa lịch sử này.
          </p>
        </motion.section>

        <div
          className={`mt-9 grid gap-5 ${
            spread === 1
              ? "mx-auto max-w-3xl"
              : spread === 3
                ? "lg:grid-cols-3"
                : "md:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          {reading.cards.map((interpreted, index) => {
            const { drawn, position } = interpreted;

            return (
              <motion.article
                key={`${drawn.card.id}-${index}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="relative overflow-hidden rounded-[1.75rem] border border-[#d8bd77]/18 bg-[#171121]/78 p-5 shadow-2xl backdrop-blur-xl"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#d9bc72]/6 blur-[65px]" />

                <div className="relative flex gap-5">
                  <div className="tarot-face-frame h-52 w-[120px] shrink-0 overflow-hidden rounded-xl">
                    <CardImage item={drawn} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#d9bc72]">
                      Lá {index + 1}
                    </p>

                    <h2 className="mt-2 text-xl font-bold leading-tight text-[#fff8e7]">
                      {drawn.card.vietnameseName}
                    </h2>

                    <p className="mt-1 text-sm text-[#9f95aa]">
                      {drawn.card.name}
                    </p>

                    <span className="mt-3 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#cbc0d3]">
                      {drawn.orientation === "upright"
                        ? "Lá xuôi"
                        : "Lá ngược"}
                    </span>

                    <span
                      className={`mt-2 inline-flex rounded-full border px-3 py-1 text-[0.68rem] ${toneClasses[interpreted.tone]}`}
                    >
                      {toneLabels[interpreted.tone]}
                    </span>
                  </div>
                </div>

                <div className="relative mt-5 border-t border-white/7 pt-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#a99af0]">
                    {position.name}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#bdb3c8]">
                    {position.description}
                  </p>
                </div>

                <div className="relative mt-4 flex flex-wrap gap-2">
                  {drawn.card.keywords.slice(0, 5).map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-[#d9bc72]/12 bg-[#d9bc72]/5 px-3 py-1 text-xs text-[#cdbd8d]"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                <details
                  open={spread === 1 || (spread === 3 && index === 0)}
                  className="group relative mt-5 border-t border-white/7 pt-4"
                >
                  <summary className="flex list-none items-center justify-between gap-3 text-sm font-semibold text-[#ead48e]">
                    <span className="flex items-center gap-2">
                      <BookOpenText className="h-4 w-4" />
                      Xem giải nghĩa chi tiết
                    </span>
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>

                  <div className="mt-5 space-y-5">
                    <section>
                      <h3 className="text-sm font-semibold text-[#f3e8cb]">
                        Bản chất của lá bài
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                        {interpreted.identity}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-sm font-semibold text-[#f3e8cb]">
                        Ý nghĩa cốt lõi
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                        {interpreted.coreMeaning}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-sm font-semibold text-[#f3e8cb]">
                        Trong chủ đề {categoryNames[category]}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                        {interpreted.contextMeaning}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-sm font-semibold text-[#f3e8cb]">
                        Vai trò trong trải bài
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                        {interpreted.roleInsight}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-sm font-semibold text-[#f3e8cb]">
                        Ý nghĩa tại vị trí này
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                        {interpreted.positionMeaning}
                      </p>
                    </section>

                    <section className="rounded-2xl border border-[#a99af0]/15 bg-[#a99af0]/5 p-4">
                      <h3 className="text-sm font-semibold text-[#c9bfff]">
                        Tín hiệu cần chú ý
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                        {interpreted.signal}
                      </p>
                    </section>

                    <section className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-emerald-300/12 bg-emerald-300/[0.035] p-4">
                        <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-200">
                          <CircleCheckBig className="h-4 w-4" />
                          Trọng tâm hành động
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                          {interpreted.practicalFocus}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-rose-300/12 bg-rose-300/[0.035] p-4">
                        <h3 className="flex items-center gap-2 text-sm font-semibold text-rose-200">
                          <AlertTriangle className="h-4 w-4" />
                          Điều cần lưu ý
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-[#bdb3c8]">
                          {interpreted.warning}
                        </p>
                      </div>
                    </section>

                    <section className="rounded-2xl border border-[#d9bc72]/14 bg-[#d9bc72]/[0.035] p-4">
                      <h3 className="flex items-center gap-2 text-sm font-semibold text-[#ead48e]">
                        <MessageCircleHeart className="h-4 w-4" />
                        Câu hỏi tự soi
                      </h3>
                      <p className="mt-2 text-sm italic leading-7 text-[#c9becf]">
                        “{interpreted.reflectionQuestion}”
                      </p>
                    </section>
                  </div>
                </details>
              </motion.article>
            );
          })}
        </div>

        <section className="mt-10">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#a99af0]">
              {spread === 1
                ? "Lời đọc dành cho hiện tại"
                : spread === 3
                  ? "Chiều sâu của mạch ba lá"
                  : "Phân tích nhiều tầng của trải bài"}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#fff8e7]">
              {spread === 1
                ? "Điều lá bài đang mời bạn nhìn lại"
                : "Câu chuyện thật sự phía sau các lá bài"}
            </h2>
          </div>

          <div className="mx-auto mt-6 grid max-w-5xl gap-5 lg:grid-cols-2">
            {reading.sections.map((section, index) => (
              <motion.article
                key={section.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * index }}
                className={`rounded-[1.75rem] border p-6 backdrop-blur-xl ${
                  sectionClasses[section.emphasis ?? "default"]
                }`}
              >
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#fff8e7]">
                  <BookOpenText className="h-5 w-5 text-[#d9bc72]" />
                  {section.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[#c6bbcf]">
                  {section.content}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {reading.currentPath && reading.intentionalPath && (
          <section className="mx-auto mt-6 grid max-w-5xl gap-5 lg:grid-cols-2">
            <div className="rounded-[1.75rem] border border-rose-300/14 bg-rose-300/[0.035] p-6 backdrop-blur-xl">
              <h2 className="flex items-center gap-3 text-lg font-bold text-[#fff8e7]">
                <AlertTriangle className="h-5 w-5 text-rose-200" />
                Nếu giữ nguyên cách phản ứng hiện tại
              </h2>
              <p className="mt-4 text-sm leading-8 text-[#c6bbcf]">
                {reading.currentPath}
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-emerald-300/14 bg-emerald-300/[0.035] p-6 backdrop-blur-xl">
              <h2 className="flex items-center gap-3 text-lg font-bold text-[#fff8e7]">
                <CircleCheckBig className="h-5 w-5 text-emerald-200" />
                Nếu chủ động thay đổi tại điểm bước ngoặt
              </h2>
              <p className="mt-4 text-sm leading-8 text-[#c6bbcf]">
                {reading.intentionalPath}
              </p>
            </div>
          </section>
        )}

        <section className="mx-auto mt-6 max-w-5xl rounded-[1.75rem] border border-white/8 bg-[#171121]/72 p-6 backdrop-blur-xl sm:p-8">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#d9bc72]">
              Chỉ dẫn thực tế
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#fff8e7]">
              Đưa thông điệp của trải bài trở lại đời sống
            </h2>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-emerald-300/14 bg-emerald-300/[0.035] p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-200">
                <CircleCheckBig className="h-4 w-4" />
                Điều nên làm ngay
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#c6bbcf]">
                {reading.guidance.doNow}
              </p>
            </div>

            <div className="rounded-2xl border border-rose-300/14 bg-rose-300/[0.035] p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-rose-200">
                <AlertTriangle className="h-4 w-4" />
                Điều không nên làm
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#c6bbcf]">
                {reading.guidance.avoid}
              </p>
            </div>

            <div className="rounded-2xl border border-[#a99af0]/16 bg-[#a99af0]/[0.04] p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#c9bfff]">
                <Lightbulb className="h-4 w-4" />
                Dấu hiệu cần quan sát
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#c6bbcf]">
                {reading.guidance.observe}
              </p>
            </div>

            <div className="rounded-2xl border border-[#d9bc72]/16 bg-[#d9bc72]/[0.04] p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#ead48e]">
                <Sparkles className="h-4 w-4" />
                Ranh giới cần giữ
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#c6bbcf]">
                {reading.guidance.boundary}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-white/8 bg-black/10 p-5 text-center">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9f95aa]">
              Câu hỏi để tự soi chiếu
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-base italic leading-8 text-[#e2d7e6]">
              “{reading.guidance.reflection}”
            </p>
          </div>
        </section>

        <section className="mx-auto mt-6 grid max-w-5xl gap-5 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-[#d9bc72]/16 bg-[#171121]/72 p-6 backdrop-blur-xl">
            <h2 className="flex items-center gap-3 text-xl font-bold text-[#fff8e7]">
              <Lightbulb className="h-5 w-5 text-[#d9bc72]" />
              Kết luận có căn cứ
            </h2>
            <p className="mt-4 text-sm leading-8 text-[#c6bbcf]">
              {reading.conclusion}
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-[#a99af0]/16 bg-[#a99af0]/[0.04] p-6 backdrop-blur-xl">
            <h2 className="flex items-center gap-3 text-xl font-bold text-[#fff8e7]">
              <MessageCircleHeart className="h-5 w-5 text-[#c9bfff]" />
              Thông điệp khép lại
            </h2>
            <p className="mt-4 text-sm leading-8 text-[#c6bbcf]">
              {reading.finalMessage}
            </p>
          </div>
        </section>

        <div className="mt-8 rounded-[1.75rem] border border-[#d8bd77]/16 bg-[#171121]/72 p-6 text-center backdrop-blur-xl">
          <p className="text-xs leading-6 text-[#8f8799]">
            Tarot mang tính chất chiêm nghiệm và giải trí. Kết quả thể hiện
            xu hướng và góc nhìn, không phải dự đoán chắc chắn hay lời khuyên
            thay thế chuyên gia.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onRedraw}
              className="flex items-center gap-2 rounded-full border border-[#d9bc72]/25 bg-[#d9bc72]/7 px-6 py-3 text-sm text-[#efd58d] transition hover:bg-[#d9bc72]/12"
            >
              <RotateCcw className="h-4 w-4" />
              Rút một trải bài khác
            </button>

            <button
              type="button"
              onClick={onHome}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10"
            >
              <Home className="h-4 w-4" />
              Về trang chủ
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
