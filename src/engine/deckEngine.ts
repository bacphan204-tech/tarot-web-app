import type {
  TarotCard,
  TarotOrientation,
} from "../types/tarot";

export interface DrawnCard {
  card: TarotCard;
  orientation: TarotOrientation;
}

/**
 * Sinh số nguyên ngẫu nhiên đều trong khoảng [0, maxExclusive)
 * bằng Web Crypto API, tránh modulo bias.
 */
function cryptoRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new RangeError("maxExclusive phải là số nguyên dương.");
  }

  const uint32Range = 0x1_0000_0000;
  const rejectionLimit =
    uint32Range - (uint32Range % maxExclusive);

  const buffer = new Uint32Array(1);
  let value = 0;

  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= rejectionLimit);

  return value % maxExclusive;
}

export function shuffleDeck(cards: TarotCard[]): TarotCard[] {
  const deck = [...cards];

  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = cryptoRandomInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

export function drawCards(
  cards: TarotCard[],
  amount: number,
  reversedProbability = 0.35,
): DrawnCard[] {
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new RangeError("Số lá cần rút phải là số nguyên dương.");
  }

  if (amount > cards.length) {
    throw new RangeError(
      `Không thể rút ${amount} lá từ bộ bài chỉ có ${cards.length} lá.`,
    );
  }

  if (
    !Number.isFinite(reversedProbability) ||
    reversedProbability < 0 ||
    reversedProbability > 1
  ) {
    throw new RangeError(
      "Tỷ lệ lá ngược phải nằm trong khoảng từ 0 đến 1.",
    );
  }

  const shuffled = shuffleDeck(cards);
  const orientationScale = 10_000;
  const reversedThreshold = Math.round(
    reversedProbability * orientationScale,
  );

  return shuffled.slice(0, amount).map((card) => ({
    card,
    orientation:
      cryptoRandomInt(orientationScale) < reversedThreshold
        ? "reversed"
        : "upright",
  }));
}
