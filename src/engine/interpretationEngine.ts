import type { DrawnCard } from "./deckEngine";
import type { SpreadPosition } from "./spreadEngine";
import { spreads } from "./spreadEngine";
import {
  getMeaningProfile,
} from "../data/tarotMeanings";
import type {
  MeaningTone,
} from "../data/tarotMeanings";
import type {
  SpreadType,
  TarotCategory,
  TarotSuit,
} from "../types/tarot";

export interface InterpretedCard {
  drawn: DrawnCard;
  position: SpreadPosition;
  identity: string;
  coreMeaning: string;
  contextMeaning: string;
  positionMeaning: string;
  signal: string;
  advice: string;
  warning: string;
  tone: MeaningTone;
}

export interface ReadingInterpretation {
  cards: InterpretedCard[];
  overview: string;
  connection: string;
  energyInsight: string;
  conclusion: string;
  finalMessage: string;
  advice: string;
  warning: string;
  overallTone: MeaningTone;
}

const categoryNames: Record<TarotCategory, string> = {
  love: "tình duyên",
  career: "sự nghiệp",
  study: "học tập",
};

const suitNames: Record<TarotSuit, string> = {
  wands: "Gậy",
  cups: "Cốc",
  swords: "Kiếm",
  pentacles: "Tiền Xu",
};

const suitContext: Record<
  TarotCategory,
  Record<TarotSuit, string>
> = {
  love: {
    wands:
      "sức hút, chủ động, đam mê và cách hai người biến cảm xúc thành hành động",
    cups:
      "cảm xúc, mức độ đồng điệu, khả năng mở lòng và sự trao đổi tình cảm",
    swords:
      "giao tiếp, suy nghĩ, ranh giới và những điều chưa được nói rõ",
    pentacles:
      "sự ổn định, cam kết thực tế, mức độ đáng tin và nền tảng lâu dài",
  },
  career: {
    wands:
      "tham vọng, động lực, dự án mới và khả năng chủ động nắm cơ hội",
    cups:
      "mức độ hài lòng, quan hệ đồng nghiệp, trực giác và sự phù hợp cảm xúc với công việc",
    swords:
      "quyết định, chiến lược, giao tiếp và cách xử lý mâu thuẫn",
    pentacles:
      "tài chính, tay nghề, tính ổn định và kết quả có thể đo lường",
  },
  study: {
    wands:
      "động lực, tinh thần khám phá, sự chủ động và mục tiêu học tập",
    cups:
      "cảm hứng, trạng thái cảm xúc, khả năng sáng tạo và kết nối với môn học",
    swords:
      "tư duy, kỳ thi, sự tập trung, phân tích và cách xử lý áp lực",
    pentacles:
      "kỷ luật, luyện tập, phương pháp, tiến độ và kết quả thực tế",
  },
};

function buildIdentity(item: DrawnCard): string {
  const { card, orientation } = item;
  const direction = orientation === "upright" ? "xuôi" : "ngược";

  if (card.arcana === "major") {
    return `${card.vietnameseName} (${card.name}) là lá ${
      card.romanNumeral ?? card.number
    } thuộc Ẩn Chính. Khi xuất hiện ở trạng thái ${direction}, lá này nói về một chủ đề có ảnh hưởng tương đối lớn đến cách bạn nhìn và lựa chọn trong tình huống.`;
  }

  if (!card.suit) {
    return `${card.vietnameseName} (${card.name}) thuộc Ẩn Phụ và đang xuất hiện ở trạng thái ${direction}.`;
  }

  return `${card.vietnameseName} (${card.name}) thuộc bộ ${
    suitNames[card.suit]
  } của Ẩn Phụ. Ở trạng thái ${direction}, lá này phản ánh một biểu hiện cụ thể trong đời sống hằng ngày.`;
}

function buildContextMeaning(
  item: DrawnCard,
  category: TarotCategory,
  coreMeaning: string,
): string {
  const { card, orientation } = item;
  const orientationLead =
    orientation === "upright"
      ? "Năng lượng của lá đang biểu hiện tương đối trực tiếp."
      : "Năng lượng của lá có thể bị chặn, hướng vào bên trong hoặc biểu hiện thiếu cân bằng.";

  if (card.arcana === "major") {
    return `Trong chủ đề ${categoryNames[category]}, ${coreMeaning} ${orientationLead}`;
  }

  if (!card.suit) {
    return `Trong chủ đề ${categoryNames[category]}, ${coreMeaning}`;
  }

  return `Trong chủ đề ${categoryNames[category]}, bộ ${
    suitNames[card.suit]
  } hướng sự chú ý đến ${suitContext[category][card.suit]}. ${coreMeaning} ${orientationLead}`;
}

function buildPositionMeaning(
  position: SpreadPosition,
  coreMeaning: string,
): string {
  const name = position.name.toLocaleLowerCase("vi-VN");

  if (name.includes("quá khứ")) {
    return `Ở vị trí ${position.name}, năng lượng này cho thấy một trải nghiệm hoặc lựa chọn trước đây vẫn đang đặt nền cho hiện tại. ${coreMeaning}`;
  }

  if (
    name.includes("hiện tại") ||
    name.includes("tình trạng")
  ) {
    return `Ở vị trí ${position.name}, đây là điều đang hoạt động rõ nhất lúc này và cần được nhìn thẳng. ${coreMeaning}`;
  }

  if (
    name.includes("tương lai") ||
    name.includes("kết quả") ||
    name.includes("xu hướng")
  ) {
    return `Ở vị trí ${position.name}, lá bài mô tả hướng có khả năng hình thành nếu cách suy nghĩ và hành động hiện tại tiếp tục. Đây không phải kết quả cố định. ${coreMeaning}`;
  }

  if (name.includes("trở ngại")) {
    return `Ở vị trí ${position.name}, mặt khó của năng lượng này có thể đang cản tiến triển hoặc khiến vấn đề lặp lại. ${coreMeaning}`;
  }

  if (name.includes("mong muốn")) {
    return `Ở vị trí ${position.name}, lá bài phản ánh kỳ vọng, nhu cầu hoặc điều bạn đang âm thầm hướng tới. ${coreMeaning}`;
  }

  if (
    name.includes("chưa được nhìn thấy") ||
    name.includes("ẩn")
  ) {
    return `Ở vị trí ${position.name}, đây có thể là yếu tố chưa được nhận ra đầy đủ nhưng đang ảnh hưởng đến quyết định. ${coreMeaning}`;
  }

  if (name.includes("lời khuyên")) {
    return `Ở vị trí ${position.name}, thông điệp của lá nên được đọc như một hướng tiếp cận thực tế thay vì lời tiên đoán. ${coreMeaning}`;
  }

  return `Trong vị trí ${position.name}, ${coreMeaning}`;
}

function buildSignal(
  item: DrawnCard,
  tone: MeaningTone,
): string {
  const keywords = item.card.keywords.slice(0, 3).join(", ");

  if (tone === "positive") {
    return `Lá bài báo hiệu khả năng phát triển thông qua các chủ đề: ${keywords}.`;
  }

  if (tone === "challenging") {
    return `Điều cần chú ý là các chủ đề ${keywords} có thể đang tạo áp lực, bị lệch hướng hoặc cần được xử lý rõ ràng hơn.`;
  }

  return `Năng lượng chính xoay quanh ${keywords}; kết quả phụ thuộc nhiều vào cách bạn cân bằng và phản ứng.`;
}

function toneScore(tone: MeaningTone): number {
  if (tone === "positive") return 1;
  if (tone === "challenging") return -1;
  return 0;
}

function getOverallTone(
  interpretedCards: InterpretedCard[],
): MeaningTone {
  const score = interpretedCards.reduce(
    (total, card) => total + toneScore(card.tone),
    0,
  );

  if (score >= 2 || (interpretedCards.length === 1 && score > 0)) {
    return "positive";
  }

  if (score <= -2 || (interpretedCards.length === 1 && score < 0)) {
    return "challenging";
  }

  return "balanced";
}

function dominantSuitInsight(
  interpretedCards: InterpretedCard[],
  category: TarotCategory,
): string {
  const counts = new Map<TarotSuit, number>();

  interpretedCards.forEach(({ drawn }) => {
    const suit = drawn.card.suit;
    if (!suit) return;
    counts.set(suit, (counts.get(suit) ?? 0) + 1);
  });

  const dominant = [...counts.entries()].sort(
    (a, b) => b[1] - a[1],
  )[0];

  if (!dominant || dominant[1] < 2) {
    return "";
  }

  return `Bộ ${suitNames[dominant[0]]} xuất hiện nhiều nhất, vì vậy trải bài đặc biệt nhấn mạnh ${suitContext[category][dominant[0]]}.`;
}

function buildEnergyInsight(
  interpretedCards: InterpretedCard[],
  category: TarotCategory,
): string {
  const majorCount = interpretedCards.filter(
    ({ drawn }) => drawn.card.arcana === "major",
  ).length;
  const reversedCount = interpretedCards.filter(
    ({ drawn }) => drawn.orientation === "reversed",
  ).length;

  const insights: string[] = [];

  if (majorCount >= Math.ceil(interpretedCards.length / 2)) {
    insights.push(
      `${majorCount}/${interpretedCards.length} lá thuộc Ẩn Chính, cho thấy vấn đề không chỉ nằm ở một sự kiện nhỏ mà còn liên quan đến lựa chọn, bài học hoặc bước chuyển quan trọng.`,
    );
  }

  if (reversedCount >= Math.ceil(interpretedCards.length / 2)) {
    insights.push(
      `${reversedCount}/${interpretedCards.length} lá xuất hiện ngược; phần lớn năng lượng có thể đang bị chặn, chưa được nói ra hoặc cần điều chỉnh từ bên trong.`,
    );
  }

  const suitInsight = dominantSuitInsight(
    interpretedCards,
    category,
  );

  if (suitInsight) {
    insights.push(suitInsight);
  }

  return (
    insights.join(" ") ||
    "Các lá phân bố khá cân bằng; không có một nhóm năng lượng duy nhất lấn át toàn bộ trải bài."
  );
}

function buildConnection(
  cards: InterpretedCard[],
  spread: SpreadType,
): string {
  if (spread === 1) {
    const card = cards[0];

    return `${card.drawn.card.vietnameseName} là trung tâm của toàn bộ trải bài. Ý nghĩa cốt lõi và vị trí hiện tại cùng hướng bạn về ${card.drawn.card.keywords
      .slice(0, 3)
      .join(", ")}.`;
  }

  if (spread === 3) {
    const [past, present, future] = cards;

    return `${past.drawn.card.vietnameseName} đặt nền bằng chủ đề ${
      past.drawn.card.keywords[0]
    }; ${present.drawn.card.vietnameseName} đưa trọng tâm về ${
      present.drawn.card.keywords[0]
    }; và ${future.drawn.card.vietnameseName} cho thấy xu hướng ${
      future.drawn.card.keywords[0]
    }. Mạch bài vì vậy đi từ ảnh hưởng cũ, qua cách bạn đang xử lý hiện tại, đến hướng có thể hình thành tiếp theo.`;
  }

  const current = cards[0];
  const obstacle = cards[2];
  const hidden = cards[4];
  const advice = cards[5];
  const outcome = cards[6];

  return `${current.drawn.card.vietnameseName} mô tả nền hiện tại, trong khi ${obstacle.drawn.card.vietnameseName} cho thấy điểm cản chính. ${hidden.drawn.card.vietnameseName} bổ sung yếu tố chưa được nhìn thấy; ${advice.drawn.card.vietnameseName} đề xuất cách phản ứng; cuối cùng ${outcome.drawn.card.vietnameseName} mô tả xu hướng kết quả. Toàn bộ trải bài nối vấn đề hiện tại với nguyên nhân, động lực ẩn, hành động cần thiết và hệ quả có thể xảy ra.`;
}

function buildOverview(
  category: TarotCategory,
  spread: SpreadType,
  tone: MeaningTone,
): string {
  const depth =
    spread === 1
      ? "một thông điệp trọng tâm"
      : spread === 3
        ? "một diễn biến gồm nền cũ, hiện tại và xu hướng"
        : "một bức tranh nhiều lớp gồm tình trạng, ảnh hưởng, trở ngại, điều ẩn, lời khuyên và kết quả";

  if (tone === "positive") {
    return `Trải bài ${categoryNames[category]} đang tạo thành ${depth}. Tổng thể nghiêng về khả năng tiến triển tích cực, nhưng kết quả vẫn cần hành động phù hợp chứ không tự xảy ra.`;
  }

  if (tone === "challenging") {
    return `Trải bài ${categoryNames[category]} đang tạo thành ${depth}. Năng lượng hiện tại có nhiều điểm cần thận trọng, làm rõ hoặc thay đổi trước khi mong chờ kết quả thuận lợi hơn.`;
  }

  return `Trải bài ${categoryNames[category]} đang tạo thành ${depth}. Năng lượng khá cân bằng: vừa có cơ hội, vừa có điều kiện và cảnh báo cần được cân nhắc.`;
}

function buildConclusion(
  category: TarotCategory,
  tone: MeaningTone,
  cards: InterpretedCard[],
): string {
  const lastCard = cards[cards.length - 1];
  const contextLead: Record<TarotCategory, string> = {
    love:
      "Trong chuyện tình cảm, điều quan trọng nhất là phân biệt cảm xúc thật với suy đoán, đồng thời quan sát mức độ đáp lại từ hai phía.",
    career:
      "Trong sự nghiệp, trải bài khuyến khích bạn kết hợp định hướng rõ với hành động có thể kiểm chứng bằng kết quả.",
    study:
      "Trong học tập, tiến triển phụ thuộc vào việc biến động lực thành phương pháp, lịch trình và sự luyện tập đều đặn.",
  };

  const toneConclusion =
    tone === "positive"
      ? "Nhìn chung, cánh cửa tiến triển đang mở nếu bạn duy trì sự rõ ràng và chủ động."
      : tone === "challenging"
        ? "Nhìn chung, đây chưa phải lúc hành động theo quán tính; cần xử lý nút thắt trước rồi mới quyết định bước lớn."
        : "Nhìn chung, tình huống chưa nghiêng hẳn về một kết quả; cách bạn phản ứng sẽ có ảnh hưởng đáng kể.";

  return `${contextLead[category]} ${toneConclusion} Lá cuối là ${lastCard.drawn.card.vietnameseName}, vì vậy xu hướng được chốt lại bằng chủ đề ${lastCard.drawn.card.keywords
    .slice(0, 3)
    .join(", ")}.`;
}

function uniqueSentences(sentences: string[]): string[] {
  return [...new Set(sentences.filter(Boolean))];
}

export function interpretReading(
  drawnCards: DrawnCard[],
  category: TarotCategory,
  spread: SpreadType,
): ReadingInterpretation {
  const positions = spreads[spread];

  const interpretedCards: InterpretedCard[] = drawnCards.map(
    (drawn, index) => {
      const position = positions[index];

      if (!position) {
        throw new Error(
          `Không tìm thấy vị trí trải bài cho lá thứ ${index + 1}.`,
        );
      }

      const profile = getMeaningProfile(
        drawn.card,
        drawn.orientation,
      );

      return {
        drawn,
        position,
        identity: buildIdentity(drawn),
        coreMeaning: profile.core,
        contextMeaning: buildContextMeaning(
          drawn,
          category,
          profile.core,
        ),
        positionMeaning: buildPositionMeaning(
          position,
          profile.core,
        ),
        signal: buildSignal(drawn, profile.tone),
        advice: profile.advice,
        warning: profile.warning,
        tone: profile.tone,
      };
    },
  );

  const overallTone = getOverallTone(interpretedCards);
  const adviceIndex = spread === 7 ? 5 : interpretedCards.length - 1;
  const adviceCard =
    interpretedCards[adviceIndex] ??
    interpretedCards[interpretedCards.length - 1];

  const challengingCards = interpretedCards.filter(
    (card) =>
      card.tone === "challenging" ||
      card.drawn.orientation === "reversed",
  );

  const warnings = uniqueSentences(
    (challengingCards.length > 0
      ? challengingCards
      : interpretedCards
    )
      .slice(0, 2)
      .map((card) => card.warning),
  );

  return {
    cards: interpretedCards,
    overview: buildOverview(category, spread, overallTone),
    connection: buildConnection(interpretedCards, spread),
    energyInsight: buildEnergyInsight(
      interpretedCards,
      category,
    ),
    conclusion: buildConclusion(
      category,
      overallTone,
      interpretedCards,
    ),
    finalMessage: adviceCard.signal,
    advice: adviceCard.advice,
    warning: warnings.join(" "),
    overallTone,
  };
}
