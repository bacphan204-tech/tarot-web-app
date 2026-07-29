import { useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { AudioProvider } from "./audio/AudioProvider";
import AppErrorBoundary from "./components/common/AppErrorBoundary";
import SoundToggle from "./components/common/SoundToggle";
import Guide from "./pages/Guide";
import Home from "./pages/Home";
import History from "./pages/History";
import Reading from "./pages/Reading";
import Result from "./pages/Result";
import Reveal from "./pages/Reveal";
import SpreadSelection from "./pages/SpreadSelection";
import type { DrawnCard } from "./engine/deckEngine";
import {
  clearSharedReadingHash,
  readSharedReadingFromLocation,
} from "./utils/readingShare";
import type {
  SpreadType,
  TarotCategory,
} from "./types/tarot";

type AppStep =
  | "category"
  | "guide"
  | "history"
  | "spread"
  | "reading"
  | "reveal"
  | "result";

const stepTitles: Record<AppStep, string> = {
  category: "Tarot Insight – Chọn chủ đề",
  guide: "Hướng dẫn sử dụng – Tarot Insight",
  history: "Lịch sử trải bài – Tarot Insight",
  spread: "Chọn kiểu trải bài – Tarot Insight",
  reading: "Chọn lá bài – Tarot Insight",
  reveal: "Lật bài – Tarot Insight",
  result: "Kết quả trải bài – Tarot Insight",
};

const stepAnnouncements: Record<AppStep, string> = {
  category: "Đã mở trang chọn chủ đề.",
  guide: "Đã mở trang hướng dẫn sử dụng.",
  history: "Đã mở lịch sử trải bài.",
  spread: "Đã mở trang chọn số lượng lá.",
  reading: "Đã mở bàn chọn bài.",
  reveal: "Đã mở màn hình lật bài.",
  result: "Đã mở kết quả trải bài.",
};

function TarotApp() {
  const shouldReduceMotion = useReducedMotion();
  const initialSharedReading = useMemo(
    () => readSharedReadingFromLocation(),
    [],
  );

  const [step, setStep] = useState<AppStep>(
    initialSharedReading ? "result" : "category",
  );
  const [category, setCategory] =
    useState<TarotCategory | null>(
      initialSharedReading?.category ?? null,
    );
  const [spread, setSpread] =
    useState<SpreadType | null>(
      initialSharedReading?.spread ?? null,
    );
  const [drawnCards, setDrawnCards] =
    useState<DrawnCard[]>(
      initialSharedReading?.cards ?? [],
    );

  useEffect(() => {
    document.title = stepTitles[step];
    document.documentElement.lang = "vi";

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [step]);

  useEffect(() => {
    const handleHashChange = () => {
      const shared = readSharedReadingFromLocation();

      if (!shared) {
        return;
      }

      setCategory(shared.category);
      setSpread(shared.spread);
      setDrawnCards(shared.cards);
      setStep("result");
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange,
      );
    };
  }, []);

  const beginNormalNavigation = () => {
    clearSharedReadingHash();
  };

  const handleSelectCategory = (
    selectedCategory: TarotCategory,
  ) => {
    beginNormalNavigation();
    setCategory(selectedCategory);
    setSpread(null);
    setDrawnCards([]);
    setStep("spread");
  };

  const handleSelectSpread = (
    selectedSpread: SpreadType,
  ) => {
    setSpread(selectedSpread);
    setDrawnCards([]);
    setStep("reading");
  };

  const handleCompleteReading = (cards: DrawnCard[]) => {
    setDrawnCards(cards);
    setStep("reveal");
  };

  const handleRedraw = () => {
    beginNormalNavigation();
    setDrawnCards([]);
    setStep("reading");
  };

  const handleRestart = () => {
    beginNormalNavigation();
    setCategory(null);
    setSpread(null);
    setDrawnCards([]);
    setStep("category");
  };

  const handleOpenGuide = () => {
    beginNormalNavigation();
    setStep("guide");
  };

  const handleOpenHistory = () => {
    beginNormalNavigation();
    setStep("history");
  };

  const handleOpenSavedReading = (
    savedCategory: TarotCategory,
    savedSpread: SpreadType,
    cards: DrawnCard[],
  ) => {
    beginNormalNavigation();
    setCategory(savedCategory);
    setSpread(savedSpread);
    setDrawnCards(cards);
    setStep("result");
  };

  return (
    <>
      <a
        href="#tarot-app-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#efd58d] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#160d21]"
      >
        Chuyển đến nội dung chính
      </a>

      <p
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {stepAnnouncements[step]}
      </p>

      <SoundToggle />

      <div id="tarot-app-content" tabIndex={-1}>
        <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
          }}
          animate={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -12,
          }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.4,
          }}
        >
          {step === "category" && (
            <Home
              onSelectCategory={handleSelectCategory}
              onOpenHistory={handleOpenHistory}
              onOpenGuide={handleOpenGuide}
            />
          )}

          {step === "guide" && (
            <Guide
              onBack={handleRestart}
              onStart={handleRestart}
            />
          )}

          {step === "history" && (
            <History
              onBack={handleRestart}
              onOpenReading={handleOpenSavedReading}
            />
          )}

          {step === "spread" && category && (
            <SpreadSelection
              category={category}
              onSelectSpread={handleSelectSpread}
              onBack={handleRestart}
            />
          )}

          {step === "reading" && category && spread && (
            <Reading
              category={category}
              spread={spread}
              onBack={() => setStep("spread")}
              onRestart={handleRestart}
              onComplete={handleCompleteReading}
            />
          )}

          {step === "reveal" &&
            category &&
            spread &&
            drawnCards.length > 0 && (
              <Reveal
                category={category}
                spread={spread}
                cards={drawnCards}
                onContinue={() => setStep("result")}
                onRedraw={handleRedraw}
              />
            )}

          {step === "result" &&
            category &&
            spread &&
            drawnCards.length > 0 && (
              <Result
                category={category}
                spread={spread}
                cards={drawnCards}
                onRedraw={handleRedraw}
                onHome={handleRestart}
                onOpenHistory={handleOpenHistory}
              />
            )}
        </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

function App() {
  return (
    <AppErrorBoundary>
      <AudioProvider>
        <TarotApp />
      </AudioProvider>
    </AppErrorBoundary>
  );
}

export default App;
