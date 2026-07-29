import { tarotCardsById } from "../data/tarotData";
import type { DrawnCard } from "../engine/deckEngine";
import type {
  SpreadType,
  TarotCategory,
  TarotOrientation,
} from "../types/tarot";

const STORAGE_KEY = "tarot-reading-history-v1";
const MAX_SAVED_READINGS = 20;

export interface StoredReadingCard {
  id: string;
  orientation: TarotOrientation;
}

export interface SavedReading {
  id: string;
  createdAt: string;
  category: TarotCategory;
  spread: SpreadType;
  cards: StoredReadingCard[];
}

export interface ReadingSnapshot {
  category: TarotCategory;
  spread: SpreadType;
  cards: DrawnCard[];
}

function isCategory(value: unknown): value is TarotCategory {
  return value === "love" || value === "career" || value === "study";
}

function isSpread(value: unknown): value is SpreadType {
  return value === 1 || value === 3 || value === 7;
}

function isOrientation(value: unknown): value is TarotOrientation {
  return value === "upright" || value === "reversed";
}

function isStoredCard(value: unknown): value is StoredReadingCard {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<StoredReadingCard>;

  return (
    typeof candidate.id === "string" &&
    tarotCardsById.has(candidate.id) &&
    isOrientation(candidate.orientation)
  );
}

function isSavedReading(value: unknown): value is SavedReading {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<SavedReading>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.createdAt === "string" &&
    isCategory(candidate.category) &&
    isSpread(candidate.spread) &&
    Array.isArray(candidate.cards) &&
    candidate.cards.length === candidate.spread &&
    candidate.cards.every(isStoredCard)
  );
}

function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `reading-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export function getSavedReadings(): SavedReading[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(isSavedReading)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime(),
      );
  } catch {
    return [];
  }
}

function writeSavedReadings(readings: SavedReading[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(readings.slice(0, MAX_SAVED_READINGS)),
  );
}

export function saveReading(
  snapshot: ReadingSnapshot,
): SavedReading {
  const saved: SavedReading = {
    id: createId(),
    createdAt: new Date().toISOString(),
    category: snapshot.category,
    spread: snapshot.spread,
    cards: snapshot.cards.map(({ card, orientation }) => ({
      id: card.id,
      orientation,
    })),
  };

  const previous = getSavedReadings();

  writeSavedReadings([saved, ...previous]);

  return saved;
}

export function deleteSavedReading(id: string): SavedReading[] {
  const next = getSavedReadings().filter(
    (reading) => reading.id !== id,
  );

  writeSavedReadings(next);

  return next;
}

export function clearSavedReadings(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export function hydrateSavedReading(
  saved: SavedReading,
): ReadingSnapshot | null {
  const cards: DrawnCard[] = [];

  for (const storedCard of saved.cards) {
    const card = tarotCardsById.get(storedCard.id);

    if (!card) {
      return null;
    }

    cards.push({
      card,
      orientation: storedCard.orientation,
    });
  }

  if (cards.length !== saved.spread) {
    return null;
  }

  return {
    category: saved.category,
    spread: saved.spread,
    cards,
  };
}
