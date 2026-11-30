export type QuizQuestion = {
  question: string;
  choices: string[];
  correct: number;
  hint: string;
  title: string;
  why: string;
  next: string;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: '蒲公英准备出发啦，谁能带它飞向远方？',
    choices: ['轻轻吹来的风', '滴答滴答的雨', '暖暖的太阳'],
    correct: 0,
    hint: '它像一把很轻的小伞，谁能把小伞吹起来？',
    title: '风，是蒲公英的\n旅行伙伴。',
    why: '蒲公英的小种子顶着轻飘飘的绒毛，像撑着一把小伞。风一吹，小伞就带它飞向远方；雨会打湿它，太阳能照暖它，却不能像风一样送它飞。',
    next: '下一题 · 认识苍耳',
  },
  {
    question: '苍耳身上有小钩子，它会请谁帮助旅行？',
    choices: ['路过的小动物', '天空中的白云', '石头上的雨水'],
    correct: 0,
    hint: '小钩子可以挂在哪里？想想小动物身上的毛。',
    title: '动物，是苍耳的\n旅行伙伴。',
    why: '苍耳果实上的小钩子像小小的魔术贴，能挂住路过动物的毛。动物走到哪儿，它就搭着便车到哪儿，最后落在新的地方。',
    next: '下一题 · 发芽的秘密',
  },
  {
    question: '种子想发芽，下面哪种环境更合适？',
    choices: ['湿润、有空气且温暖', '完全干燥的纸上', '一直泡在深水里'],
    correct: 0,
    hint: '种子需要适量的水、空气和合适的温度。',
    title: '水、空气和温度，\n帮助种子醒来。',
    why: '绿豆像在睡觉：湿润的纸巾给它水，空气让它呼吸，温暖的环境帮它醒来。太干没有水，一直泡在深水里又缺空气，都不容易发芽。',
    next: '完成挑战 · 去做实验',
  },
];
