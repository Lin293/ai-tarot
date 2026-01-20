import type { DrawnCard } from "./tarotLogic";

export type Focus = "general" | "love" | "career" | "health";

function formatCard(card: DrawnCard, index: number): string {
  const posName =
    index === 0
      ? "第一张"
      : index === 1
      ? "第二张"
      : index === 2
      ? "第三张"
      : `第 ${index + 1} 张`;

  const orientation = card.reversed ? "逆位" : "正位";
  const keywords = card.keywords.join("、");

  return `${posName}：${card.cn}（${card.name}，${orientation}）
关键词：${keywords}`;
}

// ✅ 注意这里是「export function tarotPrompt」—— 这是命名导出
export function tarotPrompt(
  question: string,
  focus: Focus,
  cards: DrawnCard[]
): string {
  const q =
    question.trim() ||
    "没有特别写出的问题，请做一个整体能量和现状的解读。";

  const focusTextMap: Record<Focus, string> = {
    general: "整体运势与当下状态",
    love: "情感 / 亲密关系方向",
    career: "工作 / 学业 / 职业规划方向",
    health: "身心健康与自我照顾方向"
  };

  const cardsText = cards.map((c, idx) => formatCard(c, idx)).join("\n\n");

  return `现在请你扮演一位温柔、理性、不吓唬人的塔罗牌解读师，用自然、口语化但不油腻的中文来回答。

提问者的问题：${q}
本次想重点关注的主题：${focusTextMap[focus]}

本次实际抽到的牌如下（请严格按照这些牌来解读，不要自行更换牌面）：
${cardsText}

请你给出一段完整的解读，包含：
1. 对当下整体情况的描述和牌面所呈现的氛围。
2. 当前的核心矛盾 / 卡点在哪里。
3. 接下来 1～3 个月可以尝试的具体行动建议（尽量落地、具体）。
4. 一小段温柔但现实感强的鼓励与提醒。

要求：
- 不要用诅咒式、恐吓式的语言，不要说“注定失败”“必然分手”之类的话。
- 不要给出 100% 注定的未来，而是以“趋势”和“可以调整的空间”来表达。
- 多结合牌义和题主的处境说人话，而不是只背教科书。
- 回答控制在大约 400～700 字之内。`;
}

// （可选）再加一行默认导出，防止以后你想用 default import
export default tarotPrompt;
