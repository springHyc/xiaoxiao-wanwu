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
    question: '蒲公英准备出发啦，\n谁能带它飞向远方？',
    choices: ['轻轻吹来的风', '滴答滴答的雨', '暖暖的太阳'],
    correct: 0,
    hint: '它像一把很轻的小伞，谁能把小伞吹起来？',
    title: '风，是蒲公英的\n旅行伙伴。',
    why: '蒲公英的种子又轻又小，带着绒毛。风一吹，就能把它们带到远处。',
    next: '下一题 · 认识苍耳',
  },
  {
    question: '苍耳身上有小钩子，\n它会请谁帮助旅行？',
    choices: ['路过的小动物', '天空中的白云', '石头上的雨水'],
    correct: 0,
    hint: '小钩子可以挂在哪里？想想小动物身上的毛。',
    title: '动物，是苍耳的\n旅行伙伴。',
    why: '苍耳果实的小钩子能挂住动物的毛，跟着动物去往新的地方。',
    next: '下一题 · 发芽的秘密',
  },
  {
    question: '种子想发芽，\n下面哪种环境更合适？',
    choices: ['湿润、有空气且温暖', '完全干燥的纸上', '一直泡在深水里'],
    correct: 0,
    hint: '种子需要适量的水、空气和合适的温度。',
    title: '水、空气和温度，\n帮助种子醒来。',
    why: '纸巾湿润、有空气、温度适宜时，绿豆更容易发芽。不要让种子一直泡在水里。',
    next: '完成挑战 · 去做实验',
  },
];
