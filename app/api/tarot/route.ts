// app/api/tarot/route.ts

import { NextResponse } from 'next/server';
import {
  type SpreadType,
  type DrawnCard,
  generateSpread,
} from '@/lib/tarotLogic';
import type { Focus } from '@/lib/tarotPrompt';

// 小工具：随机相关函数
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 伪 AI 本地解读（完全不调用 OpenAI）
function localInterpretation(
  question: string,
  focus: Focus,
  spreadType: SpreadType,
  cards: DrawnCard[],
): string {
  const q = question?.trim() || '（你没有写具体问题，所以这次解读会更偏向整体趋势。）';

  const focusLabels: Record<string, string> = {
    general: '整体运势与当下状态',
    work: '工作与事业发展',
    career: '事业与长期规划',
    love: '情感与关系',
    self: '自我成长与内在状态',
  };
  const focusLabel =
    focusLabels[(focus as string) ?? ''] || '整体状况与当下主题';

  const lines: string[] = [];

  // 开头说明
  lines.push('✨ AI 解读（本地离线版｜随机生成）');
  lines.push('');
  lines.push(
    `你问的是「${q}」。这次解读主要围绕「${focusLabel}」来看的，下面是一份结合你抽到的牌阵、尽量温柔且现实的参考。请把它当成一面镜子，而不是命运的宣判。`,
  );
  lines.push('');

  // 根据牌阵类型，给每一张牌一个“位置含义”
  const positionTextsSingle = ['这张牌像一面镜子，照出你现在整体的状态与氛围。'];

  const positionTextsThree = [
    '代表当下的整体氛围，以及这件事目前走到哪一步了。',
    '代表你此刻面对的阻碍、卡点，或需要特别留意的盲区。',
    '代表接下来 1～3 个月可以尝试的方向与行动建议。',
  ];

  cards.forEach((card, index) => {
    const posText =
      spreadType === 'three'
        ? positionTextsThree[index] ?? '带来额外的补充信息。'
        : positionTextsSingle[0];

    // 根据正位 / 逆位选关键字
    const keywords = card.reversed ? card.reversedKeywords : card.keywords;
    const pickedKeywords = shuffle(keywords).slice(
      0,
      Math.min(3, keywords.length),
    );
    const kwText = pickedKeywords.length
      ? pickedKeywords.join('、')
      : '能量变化';

    const orientationText = card.reversed ? '（逆位）' : '';

    const cardTemplates = [
      `${card.cn}${orientationText} 提醒你：${posText} 现在最核心的主题落在「${kwText}」上。它在提示你，最近的很多情绪和事件，可能都在围绕这些关键词转动。`,
      `在这组牌里，${card.cn}${orientationText} 是很关键的一张。它点出了「${kwText}」这几个字 —— ${posText}，也许你已经隐隐感觉到，只是还没有说出口。`,
      `抽到 ${card.cn}${orientationText} 并不代表好或坏，而是把「${kwText}」这样一组能量放大给你看：${posText}。这张牌邀请你，先诚实地承认自己的感受。`,
    ];

    lines.push(pickRandom(cardTemplates));
    lines.push('');
  });

  // 行动建议 / 接下来的趋势
  const nextStepTemplates = [
    '接下来 1～3 个月里，不需要一下子“解决所有问题”，而是可以先挑一两件小事开始：比如把真实想法说给一个信任的人听、为自己设一个更合理的边界，或者允许自己休息一段时间再做决定。',
    '短期内更适合用“小幅度调整”代替“翻天覆地的大改变”。只要每周为这件事做一两个具体的小动作，你就已经在悄悄改变现在的轨迹了。',
    '你可以给自己设一个温柔的实验期：先尝试一两个不会带来巨大风险的小改变，观察身边人的反馈和自己的感受，再慢慢决定要不要走得更远，而不是一次性做出极端的选择。',
  ];
  lines.push(pickRandom(nextStepTemplates));
  lines.push('');

  // 结尾安抚
  const closingTemplates = [
    '最后请记得，塔罗牌只是提供视角，不会替你做选择。真正的主导权一直在你手里。无论现在的局面多复杂，你都可以一步一步把节奏拉回到更适合自己的速度。💜',
    '整体来看，这副牌更像是一面诚实的镜子，而不是成绩单。你不需要“做对所有事”才值得被爱，只需要在当下尽量对自己诚实、对他人坦诚就够了。💜',
    '如果看完还有点不安，那也没有关系。可以把这次解读当成一次温柔的对话：先允许自己有疑惑、有摇摆，再慢慢寻找更清晰的答案。真正的决定，永远由你来下。💜',
  ];
  lines.push(pickRandom(closingTemplates));

  return lines.join('\n');
}

export async function POST(req: Request) {
  const body = await req.json();

  const question = (body.question ?? '') as string;
  const focus = (body.focus ?? 'general') as Focus;
  const spreadType = (body.spreadType ?? 'single') as SpreadType;

  // 1. 本地随机抽牌
  const cards = generateSpread(spreadType);

  // 2. 使用“伪 AI”生成随机解读（完全本地）
  const interpretation = localInterpretation(question, focus, spreadType, cards);

  // 3. 返回给前端
  return NextResponse.json({
    question,
    cards,
    interpretation,
  });
}
