import { tarotCardsById } from "../data/tarotData";
import type { DrawnCard } from "../engine/deckEngine";
import type {
  ReadingInterpretation,
} from "../engine/interpretationEngine";
import type {
  SpreadType,
  TarotCategory,
  TarotOrientation,
} from "../types/tarot";

const HASH_KEY = "reading";

interface CompactShareCard {
  i: string;
  o: "u" | "r";
}

interface SharePayload {
  v: 1;
  c: TarotCategory;
  s: SpreadType;
  d: CompactShareCard[];
}

export interface SharedReading {
  category: TarotCategory;
  spread: SpreadType;
  cards: DrawnCard[];
}

const categoryNames: Record<TarotCategory, string> = {
  love: "Tình duyên",
  career: "Sự nghiệp",
  study: "Học tập",
};

function isCategory(value: unknown): value is TarotCategory {
  return value === "love" || value === "career" || value === "study";
}

function isSpread(value: unknown): value is SpreadType {
  return value === 1 || value === 3 || value === 7;
}

function toBase64Url(value: string): string {
  return btoa(value)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/u, "");
}

function fromBase64Url(value: string): string {
  const normalized = value
    .replaceAll("-", "+")
    .replaceAll("_", "/");
  const paddingLength = (4 - (normalized.length % 4)) % 4;

  return atob(normalized + "=".repeat(paddingLength));
}

function orientationToCompact(
  orientation: TarotOrientation,
): "u" | "r" {
  return orientation === "upright" ? "u" : "r";
}

function compactToOrientation(
  value: unknown,
): TarotOrientation | null {
  if (value === "u") return "upright";
  if (value === "r") return "reversed";
  return null;
}

function encodePayload(payload: SharePayload): string {
  return toBase64Url(JSON.stringify(payload));
}

function decodePayload(encoded: string): SharePayload | null {
  try {
    const parsed: unknown = JSON.parse(fromBase64Url(encoded));

    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    const candidate = parsed as Partial<SharePayload>;

    if (
      candidate.v !== 1 ||
      !isCategory(candidate.c) ||
      !isSpread(candidate.s) ||
      !Array.isArray(candidate.d) ||
      candidate.d.length !== candidate.s
    ) {
      return null;
    }

    for (const item of candidate.d) {
      if (
        !item ||
        typeof item !== "object" ||
        typeof item.i !== "string" ||
        !tarotCardsById.has(item.i) ||
        compactToOrientation(item.o) === null
      ) {
        return null;
      }
    }

    return candidate as SharePayload;
  } catch {
    return null;
  }
}

export function createReadingShareUrl(
  category: TarotCategory,
  spread: SpreadType,
  cards: DrawnCard[],
): string {
  const payload: SharePayload = {
    v: 1,
    c: category,
    s: spread,
    d: cards.map(({ card, orientation }) => ({
      i: card.id,
      o: orientationToCompact(orientation),
    })),
  };

  const baseUrl =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}${window.location.pathname}`;

  return `${baseUrl}#${HASH_KEY}=${encodePayload(payload)}`;
}

export function readSharedReadingFromLocation(): SharedReading | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawHash = window.location.hash.replace(/^#/u, "");
  const params = new URLSearchParams(rawHash);
  const encoded = params.get(HASH_KEY);

  if (!encoded) {
    return null;
  }

  const payload = decodePayload(encoded);

  if (!payload) {
    return null;
  }

  const cards: DrawnCard[] = [];

  for (const compact of payload.d) {
    const card = tarotCardsById.get(compact.i);
    const orientation = compactToOrientation(compact.o);

    if (!card || !orientation) {
      return null;
    }

    cards.push({ card, orientation });
  }

  return {
    category: payload.c,
    spread: payload.s,
    cards,
  };
}

export function clearSharedReadingHash(): void {
  if (
    typeof window === "undefined" ||
    !window.location.hash
  ) {
    return;
  }

  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}`,
  );
}

export function buildReadingShareText(
  category: TarotCategory,
  spread: SpreadType,
  reading: ReadingInterpretation,
  shareUrl?: string,
): string {
  const cardLines = reading.cards
    .map(({ drawn, position }, index) => {
      const orientation =
        drawn.orientation === "upright" ? "xuôi" : "ngược";

      return `${index + 1}. ${position.name}: ${
        drawn.card.vietnameseName
      } (${orientation})`;
    })
    .join("\n");

  return [
    `TRẢI BÀI TAROT – ${categoryNames[category].toUpperCase()}`,
    `${spread} lá`,
    "",
    cardLines,
    "",
    `Tổng quan: ${reading.overview}`,
    "",
    `Kết luận: ${reading.conclusion}`,
    "",
    `Thông điệp: ${reading.finalMessage}`,
    "",
    "Tarot mang tính chất chiêm nghiệm và giải trí, không phải dự đoán chắc chắn.",
    shareUrl ? `\nXem trải bài: ${shareUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function copyTextToClipboard(
  text: string,
): Promise<void> {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    window.isSecureContext
  ) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Không thể sao chép nội dung.");
  }
}

export type ShareActionResult = "shared" | "copied";

export async function shareReading(
  title: string,
  text: string,
  url: string,
): Promise<ShareActionResult> {
  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function"
  ) {
    await navigator.share({ title, text, url });
    return "shared";
  }

  await copyTextToClipboard(`${text}\n\n${url}`);
  return "copied";
}

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split(/\n/u);
  const lines: string[] = [];

  paragraphs.forEach((paragraph, paragraphIndex) => {
    const words = paragraph.trim().split(/\s+/u);
    let current = "";

    words.forEach((word) => {
      const candidate = current ? `${current} ${word}` : word;

      if (
        current &&
        context.measureText(candidate).width > maxWidth
      ) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    });

    if (current) {
      lines.push(current);
    }

    if (paragraphIndex < paragraphs.length - 1) {
      lines.push("");
    }
  });

  return lines;
}

function drawWrappedText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const lines = wrapText(context, text, maxWidth);

  lines.forEach((line, index) => {
    context.fillText(line, x, y + index * lineHeight);
  });

  return y + lines.length * lineHeight;
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error(`Không tải được ảnh ${source}`));
    image.src = source;
  });
}

function drawRoundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const safeRadius = Math.min(radius, width / 2, height / 2);

  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.quadraticCurveTo(
    x + width,
    y,
    x + width,
    y + safeRadius,
  );
  context.lineTo(x + width, y + height - safeRadius);
  context.quadraticCurveTo(
    x + width,
    y + height,
    x + width - safeRadius,
    y + height,
  );
  context.lineTo(x + safeRadius, y + height);
  context.quadraticCurveTo(
    x,
    y + height,
    x,
    y + height - safeRadius,
  );
  context.lineTo(x, y + safeRadius);
  context.quadraticCurveTo(x, y, x + safeRadius, y);
  context.closePath();
}

async function canvasToBlob(
  canvas: HTMLCanvasElement,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Không thể tạo ảnh kết quả."));
        }
      },
      "image/png",
      0.95,
    );
  });
}

export async function createReadingImageBlob(
  category: TarotCategory,
  spread: SpreadType,
  reading: ReadingInterpretation,
): Promise<Blob> {
  const width = 1200;
  const cardWidth = spread === 7 ? 150 : 190;
  const cardHeight = Math.round(cardWidth * 1.72);
  const columns =
    spread === 1 ? 1 : spread === 3 ? 3 : 4;
  const cardGap = 34;
  const rows = Math.ceil(reading.cards.length / columns);
  const cardsAreaHeight = rows * (cardHeight + 105);

  const measureCanvas = document.createElement("canvas");
  const measureContext = measureCanvas.getContext("2d");

  if (!measureContext) {
    throw new Error("Trình duyệt không hỗ trợ Canvas.");
  }

  measureContext.font =
    '30px "Segoe UI", Arial, sans-serif';

  const summaryWidth = width - 160;
  const summaryLines =
    wrapText(measureContext, reading.overview, summaryWidth)
      .length +
    wrapText(measureContext, reading.conclusion, summaryWidth)
      .length +
    wrapText(
      measureContext,
      reading.finalMessage,
      summaryWidth,
    ).length;

  const height =
    360 + cardsAreaHeight + summaryLines * 44 + 520;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Trình duyệt không hỗ trợ Canvas.");
  }

  const background = context.createLinearGradient(
    0,
    0,
    width,
    height,
  );
  background.addColorStop(0, "#090510");
  background.addColorStop(0.48, "#1a0e29");
  background.addColorStop(1, "#07040c");

  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  const glow = context.createRadialGradient(
    width / 2,
    100,
    0,
    width / 2,
    100,
    650,
  );
  glow.addColorStop(0, "rgba(137, 82, 202, 0.32)");
  glow.addColorStop(1, "rgba(137, 82, 202, 0)");

  context.fillStyle = glow;
  context.fillRect(0, 0, width, 850);

  context.textAlign = "center";
  context.fillStyle = "#d9bc72";
  context.font =
    '600 22px "Segoe UI", Arial, sans-serif';
  context.fillText("TAROT READING", width / 2, 90);

  context.fillStyle = "#fff5dc";
  context.font =
    '700 58px "Segoe UI", Arial, sans-serif';
  context.fillText(
    "Thông điệp từ trải bài của bạn",
    width / 2,
    165,
  );

  context.fillStyle = "#c8bdd2";
  context.font =
    '26px "Segoe UI", Arial, sans-serif';
  context.fillText(
    `${categoryNames[category]} · ${spread} lá · ${new Date().toLocaleDateString(
      "vi-VN",
    )}`,
    width / 2,
    220,
  );

  const images = await Promise.all(
    reading.cards.map(async ({ drawn }) => {
      try {
        return await loadImage(drawn.card.image);
      } catch {
        return null;
      }
    }),
  );

  const rowWidths = new Map<number, number>();

  for (let row = 0; row < rows; row += 1) {
    const count = Math.min(
      columns,
      reading.cards.length - row * columns,
    );
    rowWidths.set(
      row,
      count * cardWidth + Math.max(0, count - 1) * cardGap,
    );
  }

  const cardsTop = 300;

  reading.cards.forEach((interpreted, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    const rowWidth = rowWidths.get(row) ?? cardWidth;
    const startX = (width - rowWidth) / 2;
    const x = startX + column * (cardWidth + cardGap);
    const y = cardsTop + row * (cardHeight + 105);
    const image = images[index];

    context.save();
    context.shadowColor = "rgba(0, 0, 0, 0.55)";
    context.shadowBlur = 28;
    context.shadowOffsetY = 14;

    drawRoundedRect(
      context,
      x - 5,
      y - 5,
      cardWidth + 10,
      cardHeight + 10,
      18,
    );
    context.fillStyle = "#d9bc72";
    context.fill();
    context.restore();

    context.save();
    drawRoundedRect(
      context,
      x,
      y,
      cardWidth,
      cardHeight,
      14,
    );
    context.clip();

    if (image) {
      if (interpreted.drawn.orientation === "reversed") {
        context.translate(
          x + cardWidth / 2,
          y + cardHeight / 2,
        );
        context.rotate(Math.PI);
        context.drawImage(
          image,
          -cardWidth / 2,
          -cardHeight / 2,
          cardWidth,
          cardHeight,
        );
      } else {
        context.drawImage(
          image,
          x,
          y,
          cardWidth,
          cardHeight,
        );
      }
    } else {
      context.fillStyle = "#211335";
      context.fillRect(x, y, cardWidth, cardHeight);
      context.fillStyle = "#d9bc72";
      context.font =
        '48px "Segoe UI Symbol", "Segoe UI", sans-serif';
      context.textAlign = "center";
      context.fillText(
        "✦",
        x + cardWidth / 2,
        y + cardHeight / 2,
      );
    }

    context.restore();

    context.textAlign = "center";
    context.fillStyle = "#fff5dc";
    context.font =
      '700 22px "Segoe UI", Arial, sans-serif';
    context.fillText(
      interpreted.drawn.card.vietnameseName,
      x + cardWidth / 2,
      y + cardHeight + 36,
      cardWidth + 28,
    );

    context.fillStyle = "#a99af0";
    context.font =
      '18px "Segoe UI", Arial, sans-serif';
    context.fillText(
      interpreted.position.name,
      x + cardWidth / 2,
      y + cardHeight + 66,
      cardWidth + 28,
    );

    context.fillStyle = "#bcb1c7";
    context.font =
      '16px "Segoe UI", Arial, sans-serif';
    context.fillText(
      interpreted.drawn.orientation === "upright"
        ? "Lá xuôi"
        : "Lá ngược",
      x + cardWidth / 2,
      y + cardHeight + 91,
    );
  });

  let textY = cardsTop + cardsAreaHeight + 40;
  const boxX = 65;
  const boxWidth = width - 130;

  const drawSection = (
    title: string,
    content: string,
    accent: string,
  ) => {
    context.font =
      '30px "Segoe UI", Arial, sans-serif';
    const lines = wrapText(context, content, boxWidth - 80);
    const boxHeight = 112 + lines.length * 44;

    drawRoundedRect(
      context,
      boxX,
      textY,
      boxWidth,
      boxHeight,
      28,
    );
    context.fillStyle = "rgba(23, 17, 33, 0.88)";
    context.fill();
    context.strokeStyle = "rgba(217, 188, 114, 0.18)";
    context.lineWidth = 2;
    context.stroke();

    context.textAlign = "left";
    context.fillStyle = accent;
    context.font =
      '700 25px "Segoe UI", Arial, sans-serif';
    context.fillText(title, boxX + 40, textY + 48);

    context.fillStyle = "#d1c7d8";
    context.font =
      '30px "Segoe UI", Arial, sans-serif';
    drawWrappedText(
      context,
      content,
      boxX + 40,
      textY + 96,
      boxWidth - 80,
      44,
    );

    textY += boxHeight + 30;
  };

  drawSection(
    "TỔNG QUAN",
    reading.overview,
    "#a99af0",
  );
  drawSection(
    "KẾT LUẬN",
    reading.conclusion,
    "#d9bc72",
  );
  drawSection(
    "THÔNG ĐIỆP",
    reading.finalMessage,
    "#9fddc0",
  );

  context.textAlign = "center";
  context.fillStyle = "#8f849a";
  context.font =
    '20px "Segoe UI", Arial, sans-serif';
  context.fillText(
    "Tarot mang tính chất chiêm nghiệm và giải trí, không phải dự đoán chắc chắn.",
    width / 2,
    height - 75,
  );

  return canvasToBlob(canvas);
}

export async function downloadReadingImage(
  category: TarotCategory,
  spread: SpreadType,
  reading: ReadingInterpretation,
): Promise<void> {
  const blob = await createReadingImageBlob(
    category,
    spread,
    reading,
  );
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const timestamp = new Date()
    .toISOString()
    .slice(0, 19)
    .replaceAll(":", "-");

  anchor.href = url;
  anchor.download = `tarot-${category}-${spread}-la-${timestamp}.png`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}
