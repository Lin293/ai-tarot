// lib/tarotCards.ts

export type TarotSuit = 'Major' | 'Wands' | 'Cups' | 'Swords' | 'Pentacles';

export interface TarotCard {
  id: string;
  name: string; // 英文名称
  cn: string; // 中文名称
  suit: TarotSuit;
  rank: string; // 牌面等级描述，例如 "0", "Ace", "Two", "King"
  keywords: string[]; // 正位关键词
  reversedKeywords: string[]; // 逆位关键词
}

// 完整 78 张塔罗牌（简化版关键词，可后续自行润色）
export const tarotDeck: TarotCard[] = [
  // Major Arcana
  {
    id: 'major_00',
    name: 'The Fool',
    cn: '愚者',
    suit: 'Major',
    rank: '0',
    keywords: ['开始', '冒险', '天真', '信任宇宙'],
    reversedKeywords: ['冲动', '不负责任', '迷茫', '轻率']
  },
  {
    id: 'major_01',
    name: 'The Magician',
    cn: '魔术师',
    suit: 'Major',
    rank: '1',
    keywords: ['行动力', '创造', '意志', '资源整合'],
    reversedKeywords: ['欺骗', '心不在焉', '方向不明', '浪费才能']
  },
  {
    id: 'major_02',
    name: 'The High Priestess',
    cn: '女祭司',
    suit: 'Major',
    rank: '2',
    keywords: ['直觉', '内在智慧', '沉静', '潜意识'],
    reversedKeywords: ['压抑情绪', '逃避现实', '过度冷静', '迷失自我']
  },
  {
    id: 'major_03',
    name: 'The Empress',
    cn: '皇后',
    suit: 'Major',
    rank: '3',
    keywords: ['丰盛', '滋养', '创造力', '感性'],
    reversedKeywords: ['过度放纵', '情绪化', '依赖', '懒散']
  },
  {
    id: 'major_04',
    name: 'The Emperor',
    cn: '皇帝',
    suit: 'Major',
    rank: '4',
    keywords: ['权威', '秩序', '结构', '责任'],
    reversedKeywords: ['专制', '控制欲', '僵化', '缺乏弹性']
  },
  {
    id: 'major_05',
    name: 'The Hierophant',
    cn: '教皇',
    suit: 'Major',
    rank: '5',
    keywords: ['传统', '规则', '导师', '学习'],
    reversedKeywords: ['教条', '盲从', '反叛', '形式主义']
  },
  {
    id: 'major_06',
    name: 'The Lovers',
    cn: '恋人',
    suit: 'Major',
    rank: '6',
    keywords: ['选择', '关系', '亲密', '价值观一致'],
    reversedKeywords: ['犹豫不决', '诱惑', '价值冲突', '不和谐']
  },
  {
    id: 'major_07',
    name: 'The Chariot',
    cn: '战车',
    suit: 'Major',
    rank: '7',
    keywords: ['前进', '意志', '掌控', '胜利'],
    reversedKeywords: ['失控', '急躁', '方向混乱', '被动']
  },
  {
    id: 'major_08',
    name: 'Strength',
    cn: '力量',
    suit: 'Major',
    rank: '8',
    keywords: ['内在力量', '温柔的坚持', '勇气', '自我接纳'],
    reversedKeywords: ['自卑', '压抑', '暴躁', '缺乏自制']
  },
  {
    id: 'major_09',
    name: 'The Hermit',
    cn: '隐者',
    suit: 'Major',
    rank: '9',
    keywords: ['独处', '思考', '内省', '寻找答案'],
    reversedKeywords: ['孤立', '封闭', '逃避社交', '固执']
  },
  {
    id: 'major_10',
    name: 'Wheel of Fortune',
    cn: '命运之轮',
    suit: 'Major',
    rank: '10',
    keywords: ['变化', '转机', '周期', '机遇'],
    reversedKeywords: ['反复', '停滞', '错失机会', '被动等待']
  },
  {
    id: 'major_11',
    name: 'Justice',
    cn: '正义',
    suit: 'Major',
    rank: '11',
    keywords: ['公平', '因果', '决策', '理性'],
    reversedKeywords: ['偏见', '不公', '推诿责任', '自欺']
  },
  {
    id: 'major_12',
    name: 'The Hanged Man',
    cn: '倒吊人',
    suit: 'Major',
    rank: '12',
    keywords: ['暂停', '转换视角', '牺牲', '顺其自然'],
    reversedKeywords: ['僵局', '被迫停滞', '抗拒改变', '无意义的牺牲']
  },
  {
    id: 'major_13',
    name: 'Death',
    cn: '死神',
    suit: 'Major',
    rank: '13',
    keywords: ['结束', '转化', '放下', '新生'],
    reversedKeywords: ['拖延结束', '不肯放手', '停滞', '恐惧变化']
  },
  {
    id: 'major_14',
    name: 'Temperance',
    cn: '节制',
    suit: 'Major',
    rank: '14',
    keywords: ['平衡', '调和', '耐心', '适度'],
    reversedKeywords: ['失衡', '极端', '焦躁', '过度纵容']
  },
  {
    id: 'major_15',
    name: 'The Devil',
    cn: '恶魔',
    suit: 'Major',
    rank: '15',
    keywords: ['欲望', '束缚', '上瘾', '执着'],
    reversedKeywords: ['解脱', '觉察束缚', '开始松绑', '戒断']
  },
  {
    id: 'major_16',
    name: 'The Tower',
    cn: '高塔',
    suit: 'Major',
    rank: '16',
    keywords: ['突变', '崩塌', '真相显现', '打破旧结构'],
    reversedKeywords: ['延迟爆发', '抗拒崩塌', '安全幻象', '小范围震荡']
  },
  {
    id: 'major_17',
    name: 'The Star',
    cn: '星星',
    suit: 'Major',
    rank: '17',
    keywords: ['希望', '疗愈', '灵感', '温柔的指引'],
    reversedKeywords: ['失望', '自我怀疑', '理想褪色', '信心不足']
  },
  {
    id: 'major_18',
    name: 'The Moon',
    cn: '月亮',
    suit: 'Major',
    rank: '18',
    keywords: ['情绪', '梦境', '不安', '想象力'],
    reversedKeywords: ['情绪稳定', '迷雾散去', '看清真相', '恐惧消融']
  },
  {
    id: 'major_19',
    name: 'The Sun',
    cn: '太阳',
    suit: 'Major',
    rank: '19',
    keywords: ['喜悦', '成功', '童真', '清晰'],
    reversedKeywords: ['短暂的不快', '乐观不足', '疲惫', '光芒被遮挡']
  },
  {
    id: 'major_20',
    name: 'Judgement',
    cn: '审判',
    suit: 'Major',
    rank: '20',
    keywords: ['觉醒', '复苏', '重要决定', '自我评估'],
    reversedKeywords: ['自我批判', '逃避召唤', '迟疑', '停留在过去']
  },
  {
    id: 'major_21',
    name: 'The World',
    cn: '世界',
    suit: 'Major',
    rank: '21',
    keywords: ['完成', '整合', '圆满', '新阶段的门'],
    reversedKeywords: ['未竟之事', '循环未完', '拖延', '害怕结束']
  },

  // Wands - Fire / 行动与热情
  {
    id: 'wands_ace',
    name: 'Ace of Wands',
    cn: '权杖王牌',
    suit: 'Wands',
    rank: 'Ace',
    keywords: ['灵感', '新开始', '动力', '激情'],
    reversedKeywords: ['热情消退', '开局受阻', '拖延', '方向不明']
  },
  {
    id: 'wands_2',
    name: 'Two of Wands',
    cn: '权杖二',
    suit: 'Wands',
    rank: 'Two',
    keywords: ['规划', '远景', '选择', '拓展'],
    reversedKeywords: ['犹豫', '不敢走出去', '视野受限', '保守']
  },
  {
    id: 'wands_3',
    name: 'Three of Wands',
    cn: '权杖三',
    suit: 'Wands',
    rank: 'Three',
    keywords: ['等待成果', '合作', '长期计划', '扩张'],
    reversedKeywords: ['进展缓慢', '预期落空', '沟通不畅', '方向偏移']
  },
  {
    id: 'wands_4',
    name: 'Four of Wands',
    cn: '权杖四',
    suit: 'Wands',
    rank: 'Four',
    keywords: ['庆祝', '稳定基础', '归属感', '阶段性成果'],
    reversedKeywords: ['安全感不足', '家庭/团队矛盾', '迟来的庆祝', '心不在焉']
  },
  {
    id: 'wands_5',
    name: 'Five of Wands',
    cn: '权杖五',
    suit: 'Wands',
    rank: 'Five',
    keywords: ['竞争', '摩擦', '观点冲突', '练兵'],
    reversedKeywords: ['避免冲突', '压抑不满', '无意义的争执', '内耗']
  },
  {
    id: 'wands_6',
    name: 'Six of Wands',
    cn: '权杖六',
    suit: 'Wands',
    rank: 'Six',
    keywords: ['胜利', '认可', '被看见', '自信'],
    reversedKeywords: ['骄傲', '期待落空', '缺乏认可', '成就感不足']
  },
  {
    id: 'wands_7',
    name: 'Seven of Wands',
    cn: '权杖七',
    suit: 'Wands',
    rank: 'Seven',
    keywords: ['捍卫立场', '坚持', '压力下的勇气'],
    reversedKeywords: ['防御过度', '感到疲惫', '退缩', '缺乏底气']
  },
  {
    id: 'wands_8',
    name: 'Eight of Wands',
    cn: '权杖八',
    suit: 'Wands',
    rank: 'Eight',
    keywords: ['快速进展', '消息', '行动', '高效率'],
    reversedKeywords: ['延迟', '计划打乱', '节奏太快', '难以消化']
  },
  {
    id: 'wands_9',
    name: 'Nine of Wands',
    cn: '权杖九',
    suit: 'Wands',
    rank: 'Nine',
    keywords: ['坚持到最后', '谨慎', '防御', '经验'],
    reversedKeywords: ['精疲力竭', '过度提防', '想放弃', '神经紧绷']
  },
  {
    id: 'wands_10',
    name: 'Ten of Wands',
    cn: '权杖十',
    suit: 'Wands',
    rank: 'Ten',
    keywords: ['负担', '责任', '任务过多', '扛起来'],
    reversedKeywords: ['学会放下', '分担压力', '被压垮', '拖延问题']
  },
  {
    id: 'wands_page',
    name: 'Page of Wands',
    cn: '权杖侍者',
    suit: 'Wands',
    rank: 'Page',
    keywords: ['好奇', '尝试', '消息', '初步行动'],
    reversedKeywords: ['三分钟热度', '缺乏计划', '不成熟', '冲动']
  },
  {
    id: 'wands_knight',
    name: 'Knight of Wands',
    cn: '权杖骑士',
    suit: 'Wands',
    rank: 'Knight',
    keywords: ['冒险', '热情', '旅行', '大胆前进'],
    reversedKeywords: ['莽撞', '易怒', '半途而废', '方向飘忽']
  },
  {
    id: 'wands_queen',
    name: 'Queen of Wands',
    cn: '权杖王后',
    suit: 'Wands',
    rank: 'Queen',
    keywords: ['自信', '魅力', '领导力', '热情温暖'],
    reversedKeywords: ['嫉妒', '不安', '控制欲', '内心怯懦']
  },
  {
    id: 'wands_king',
    name: 'King of Wands',
    cn: '权杖国王',
    suit: 'Wands',
    rank: 'King',
    keywords: ['远见', '统筹', '创业精神', '果断'],
    reversedKeywords: ['固执', '独断', '急躁', '不听建议']
  },

  // Cups - Water / 情感与关系
  {
    id: 'cups_ace',
    name: 'Ace of Cups',
    cn: '圣杯王牌',
    suit: 'Cups',
    rank: 'Ace',
    keywords: ['情感新生', '心被打开', '灵感', '温柔'],
    reversedKeywords: ['情绪堵塞', '表达困难', '空虚', '失望']
  },
  {
    id: 'cups_2',
    name: 'Two of Cups',
    cn: '圣杯二',
    suit: 'Cups',
    rank: 'Two',
    keywords: ['连结', '互相吸引', '合作', '和解'],
    reversedKeywords: ['误解', '关系失衡', '单向付出', '疏远']
  },
  {
    id: 'cups_3',
    name: 'Three of Cups',
    cn: '圣杯三',
    suit: 'Cups',
    rank: 'Three',
    keywords: ['友情', '聚会', '庆祝', '支持'],
    reversedKeywords: ['八卦', '社交疲惫', '表面热闹', '过度放纵']
  },
  {
    id: 'cups_4',
    name: 'Four of Cups',
    cn: '圣杯四',
    suit: 'Cups',
    rank: 'Four',
    keywords: ['倦怠', '情绪低落', '对现状无感', '内省'],
    reversedKeywords: ['重新感兴趣', '愿意尝试', '走出闷闷不乐', '机会出现']
  },
  {
    id: 'cups_5',
    name: 'Five of Cups',
    cn: '圣杯五',
    suit: 'Cups',
    rank: 'Five',
    keywords: ['失落', '后悔', '哀伤', '关注失去'],
    reversedKeywords: ['走出悲伤', '看到还有的', '原谅自己', '重新选择']
  },
  {
    id: 'cups_6',
    name: 'Six of Cups',
    cn: '圣杯六',
    suit: 'Cups',
    rank: 'Six',
    keywords: ['怀旧', '童年回忆', '单纯关系', '温暖'],
    reversedKeywords: ['困在过去', '美化记忆', '拒绝成长', '幼稚']
  },
  {
    id: 'cups_7',
    name: 'Seven of Cups',
    cn: '圣杯七',
    suit: 'Cups',
    rank: 'Seven',
    keywords: ['幻想', '选择很多', '灵感涌现', '梦想'],
    reversedKeywords: ['看清现实', '聚焦', '做决定', '割舍幻想']
  },
  {
    id: 'cups_8',
    name: 'Eight of Cups',
    cn: '圣杯八',
    suit: 'Cups',
    rank: 'Eight',
    keywords: ['离开', '放弃不满足', '寻找意义', '内心召唤'],
    reversedKeywords: ['舍不得走', '反复纠缠', '情感依赖', '拖延离开']
  },
  {
    id: 'cups_9',
    name: 'Nine of Cups',
    cn: '圣杯九',
    suit: 'Cups',
    rank: 'Nine',
    keywords: ['愿望成真', '满足', '享受生活', '感恩'],
    reversedKeywords: ['过度纵欲', '空虚满足', '骄傲自满', '缺乏深度']
  },
  {
    id: 'cups_10',
    name: 'Ten of Cups',
    cn: '圣杯十',
    suit: 'Cups',
    rank: 'Ten',
    keywords: ['情感圆满', '家庭幸福', '和谐', '长久支持'],
    reversedKeywords: ['表面和谐', '家庭矛盾', '价值观不同', '承诺不稳']
  },
  {
    id: 'cups_page',
    name: 'Page of Cups',
    cn: '圣杯侍者',
    suit: 'Cups',
    rank: 'Page',
    keywords: ['情感讯息', '灵感', '艺术气质', '温柔的示好'],
    reversedKeywords: ['情绪化', '自怜', '缺乏责任感', '暧昧不清']
  },
  {
    id: 'cups_knight',
    name: 'Knight of Cups',
    cn: '圣杯骑士',
    suit: 'Cups',
    rank: 'Knight',
    keywords: ['浪漫', '追求', '理想主义', '感性行动'],
    reversedKeywords: ['多情', '不切实际', '逃避现实', '容易失望']
  },
  {
    id: 'cups_queen',
    name: 'Queen of Cups',
    cn: '圣杯王后',
    suit: 'Cups',
    rank: 'Queen',
    keywords: ['共情', '敏感', '照顾他人', '直觉强'],
    reversedKeywords: ['情绪失衡', '过度牺牲', '玻璃心', '自我忽视']
  },
  {
    id: 'cups_king',
    name: 'King of Cups',
    cn: '圣杯国王',
    suit: 'Cups',
    rank: 'King',
    keywords: ['情绪成熟', '包容', '稳定支持', '温柔权威'],
    reversedKeywords: ['情绪压抑', '冷漠', '操控情感', '被动攻击']
  },

  // Swords - Air / 思维与沟通
  {
    id: 'swords_ace',
    name: 'Ace of Swords',
    cn: '宝剑王牌',
    suit: 'Swords',
    rank: 'Ace',
    keywords: ['真相', '清晰思考', '新想法', '决断'],
    reversedKeywords: ['混乱', '误解', '犹豫', '沟通困难']
  },
  {
    id: 'swords_2',
    name: 'Two of Swords',
    cn: '宝剑二',
    suit: 'Swords',
    rank: 'Two',
    keywords: ['僵局', '权衡', '暂时停顿', '理性防御'],
    reversedKeywords: ['打破僵局', '做出选择', '承认情绪', '不再回避']
  },
  {
    id: 'swords_3',
    name: 'Three of Swords',
    cn: '宝剑三',
    suit: 'Swords',
    rank: 'Three',
    keywords: ['心碎', '分离', '失望', '坦白的痛'],
    reversedKeywords: ['疗愈', '放下痛苦', '原谅', '心伤复原']
  },
  {
    id: 'swords_4',
    name: 'Four of Swords',
    cn: '宝剑四',
    suit: 'Swords',
    rank: 'Four',
    keywords: ['休息', '修养', '暂时退场', '精神充电'],
    reversedKeywords: ['过度焦虑', '睡眠不足', '不肯停下', '积累压力']
  },
  {
    id: 'swords_5',
    name: 'Five of Swords',
    cn: '宝剑五',
    suit: 'Swords',
    rank: 'Five',
    keywords: ['争执', '胜负心', '不愉快的胜利', '自尊受损'],
    reversedKeywords: ['和解', '放下输赢', '反思行为', '止损']
  },
  {
    id: 'swords_6',
    name: 'Six of Swords',
    cn: '宝剑六',
    suit: 'Swords',
    rank: 'Six',
    keywords: ['过渡', '离开困难', '理性解决', '慢慢好转'],
    reversedKeywords: ['原地打转', '难以放下', '反复纠缠', '进展缓慢']
  },
  {
    id: 'swords_7',
    name: 'Seven of Swords',
    cn: '宝剑七',
    suit: 'Swords',
    rank: 'Seven',
    keywords: ['策略', '隐秘行动', '偷走', '保留信息'],
    reversedKeywords: ['真相曝光', '坦诚', '计划被看穿', '良心不安']
  },
  {
    id: 'swords_8',
    name: 'Eight of Swords',
    cn: '宝剑八',
    suit: 'Swords',
    rank: 'Eight',
    keywords: ['自我束缚', '受限', '负面思维', '动弹不得'],
    reversedKeywords: ['解放自己', '打破枷锁', '改变视角', '重获行动力']
  },
  {
    id: 'swords_9',
    name: 'Nine of Swords',
    cn: '宝剑九',
    suit: 'Swords',
    rank: 'Nine',
    keywords: ['失眠', '焦虑', '内疚', '过度担忧'],
    reversedKeywords: ['担忧减轻', '面对问题', '寻求支持', '走出噩梦']
  },
  {
    id: 'swords_10',
    name: 'Ten of Swords',
    cn: '宝剑十',
    suit: 'Swords',
    rank: 'Ten',
    keywords: ['结束', '重创', '崩溃', '到此为止'],
    reversedKeywords: ['痛苦已到尾声', '开始复苏', '重新站起', '放下过去']
  },
  {
    id: 'swords_page',
    name: 'Page of Swords',
    cn: '宝剑侍者',
    suit: 'Swords',
    rank: 'Page',
    keywords: ['好奇心', '学习', '观察', '信息收集'],
    reversedKeywords: ['话多', '八卦', '不成熟的表达', '猜疑']
  },
  {
    id: 'swords_knight',
    name: 'Knight of Swords',
    cn: '宝剑骑士',
    suit: 'Swords',
    rank: 'Knight',
    keywords: ['果断行动', '理性冲刺', '直言不讳'],
    reversedKeywords: ['鲁莽', '冲动发言', '攻击性', '不顾后果']
  },
  {
    id: 'swords_queen',
    name: 'Queen of Swords',
    cn: '宝剑王后',
    suit: 'Swords',
    rank: 'Queen',
    keywords: ['清醒', '理性', '界限感', '诚实'],
    reversedKeywords: ['冷漠', '苛刻', '过度批判', '拒人千里']
  },
  {
    id: 'swords_king',
    name: 'King of Swords',
    cn: '宝剑国王',
    suit: 'Swords',
    rank: 'King',
    keywords: ['逻辑', '决策', '权威', '清晰判断'],
    reversedKeywords: ['专断', '情感疏离', '滥用权力', '顽固']
  },

  // Pentacles - Earth / 物质与现实
  {
    id: 'pentacles_ace',
    name: 'Ace of Pentacles',
    cn: '钱币王牌',
    suit: 'Pentacles',
    rank: 'Ace',
    keywords: ['新机会', '现实基础', '财富种子', '踏实开始'],
    reversedKeywords: ['机会流失', '资源浪费', '起步不稳', '缺乏规划']
  },
  {
    id: 'pentacles_2',
    name: 'Two of Pentacles',
    cn: '钱币二',
    suit: 'Pentacles',
    rank: 'Two',
    keywords: ['平衡资源', '多线处理', '灵活', '权衡现实'],
    reversedKeywords: ['忙乱', '失衡', '时间管理失控', '顾此失彼']
  },
  {
    id: 'pentacles_3',
    name: 'Three of Pentacles',
    cn: '钱币三',
    suit: 'Pentacles',
    rank: 'Three',
    keywords: ['合作', '专业技能', '团队项目', '打磨作品'],
    reversedKeywords: ['协作不顺', '沟通不良', '不被认可', '标准不一']
  },
  {
    id: 'pentacles_4',
    name: 'Four of Pentacles',
    cn: '钱币四',
    suit: 'Pentacles',
    rank: 'Four',
    keywords: ['占有', '保守', '稳固', '存钱'],
    reversedKeywords: ['放手', '慷慨', '不再紧抓', '调整安全感']
  },
  {
    id: 'pentacles_5',
    name: 'Five of Pentacles',
    cn: '钱币五',
    suit: 'Pentacles',
    rank: 'Five',
    keywords: ['匮乏', '被排斥', '经济压力', '孤单'],
    reversedKeywords: ['获得支持', '缓解困境', '资源出现', '重新连接']
  },
  {
    id: 'pentacles_6',
    name: 'Six of Pentacles',
    cn: '钱币六',
    suit: 'Pentacles',
    rank: 'Six',
    keywords: ['给予与接受', '资源流动', '帮助他人', '公平分享'],
    reversedKeywords: ['不平等', '施舍感', '单向付出', '有条件的帮助']
  },
  {
    id: 'pentacles_7',
    name: 'Seven of Pentacles',
    cn: '钱币七',
    suit: 'Pentacles',
    rank: 'Seven',
    keywords: ['耐心等待', '长期投入', '评估成果', '慢成长'],
    reversedKeywords: ['急躁', '怀疑投入是否值得', '想放弃', '缺乏耐心']
  },
  {
    id: 'pentacles_8',
    name: 'Eight of Pentacles',
    cn: '钱币八',
    suit: 'Pentacles',
    rank: 'Eight',
    keywords: ['打磨技能', '认真工作', '专注', '手艺'],
    reversedKeywords: ['机械劳动', '倦怠', '缺乏热情', '只为生存']
  },
  {
    id: 'pentacles_9',
    name: 'Nine of Pentacles',
    cn: '钱币九',
    suit: 'Pentacles',
    rank: 'Nine',
    keywords: ['独立', '物质稳定', '享受成果', '优雅生活'],
    reversedKeywords: ['依赖他人', '表面光鲜', '内心不安', '担忧失去']
  },
  {
    id: 'pentacles_10',
    name: 'Ten of Pentacles',
    cn: '钱币十',
    suit: 'Pentacles',
    rank: 'Ten',
    keywords: ['家族财富', '长期稳定', '传承', '安全基础'],
    reversedKeywords: ['家族压力', '价值观差异', '资源分配不公', '长期规划缺失']
  },
  {
    id: 'pentacles_page',
    name: 'Page of Pentacles',
    cn: '钱币侍者',
    suit: 'Pentacles',
    rank: 'Page',
    keywords: ['学习机会', '实习', '踏实的开始', '认真实干'],
    reversedKeywords: ['拖延', '学习态度不佳', '缺乏专注', '心思不在正事上']
  },
  {
    id: 'pentacles_knight',
    name: 'Knight of Pentacles',
    cn: '钱币骑士',
    suit: 'Pentacles',
    rank: 'Knight',
    keywords: ['稳重', '踏实前进', '坚持不懈', '责任感'],
    reversedKeywords: ['过度保守', '固执', '行动缓慢', '缺乏灵活']
  },
  {
    id: 'pentacles_queen',
    name: 'Queen of Pentacles',
    cn: '钱币王后',
    suit: 'Pentacles',
    rank: 'Queen',
    keywords: ['务实照顾', '物质与情感兼顾', '温暖', '资源管理'],
    reversedKeywords: ['过度操劳', '忽略自己', '只重物质', '控制欲']
  },
  {
    id: 'pentacles_king',
    name: 'King of Pentacles',
    cn: '钱币国王',
    suit: 'Pentacles',
    rank: 'King',
    keywords: ['事业成功', '稳定领袖', '现实主义', '可靠'],
    reversedKeywords: ['物质至上', '顽固', '吝啬', '缺乏弹性']
  }
];
export default tarotDeck;
