import tarotDeck from "./tarotCards";

export type SpreadType = "single" | "three";

export interface DrawnCard {
  id: string;
  name: string;
  cn: string;
  reversed: boolean;
  keywords: string[];
  reversedKeywords: string[];
}

export function generateSpread(type: SpreadType): DrawnCard[] {
  const cards = [...tarotDeck];

  // 随机打乱牌堆（Fisher-Yates 洗牌）
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  const count = type === "single" ? 1 : 3;

  const selected = cards.slice(0, count);

  // 为每张牌随机决定是否逆位，并带上对应的关键词
  const spread = selected.map((card) => {
    const reversed = Math.random() < 0.5;

    return {
      id: card.id,
      name: card.name,
      cn: card.cn,
      reversed,
      keywords: reversed ? card.reversedKeywords : card.keywords,
      reversedKeywords: card.reversedKeywords
    };
  });

  return spread;
}
