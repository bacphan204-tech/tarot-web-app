export type TarotCategory = "love" | "career" | "study";

export type TarotOrientation = "upright" | "reversed";

export type SpreadType = 1 | 3 | 7;

export type TarotArcana = "major" | "minor";

export type TarotSuit = "wands" | "cups" | "swords" | "pentacles";

export type TarotElement = "fire" | "water" | "air" | "earth";

export type TarotRank =
  | "ace"
  | "two"
  | "three"
  | "four"
  | "five"
  | "six"
  | "seven"
  | "eight"
  | "nine"
  | "ten"
  | "page"
  | "knight"
  | "queen"
  | "king";

export interface TarotCard {
  /** Vị trí duy nhất trong bộ bài, từ 0 đến 77. */
  deckIndex: number;

  /** ID ổn định dùng cho dữ liệu, ảnh và logic kết hợp. */
  id: string;

  /** Số của lá: Major 0–21; Minor 1–14. */
  number: number;

  name: string;
  vietnameseName: string;

  arcana: TarotArcana;
  romanNumeral?: string;

  suit?: TarotSuit;
  element?: TarotElement;
  rank?: TarotRank;

  /** Đường dẫn tính từ thư mục public. */
  image: string;

  /** Từ khóa nền tảng, chưa phụ thuộc chủ đề hoặc vị trí trải bài. */
  keywords: string[];
}

export interface TarotMeaning {
  general: string;
  love: string;
  career: string;
  study: string;
  advice: string;
  warning: string;
}

export interface TarotCardMeanings {
  upright: TarotMeaning;
  reversed: TarotMeaning;
}

export type TarotMeaningMap = Record<string, TarotCardMeanings>;
