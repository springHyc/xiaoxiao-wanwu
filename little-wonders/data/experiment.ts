export type ExperimentStep = {
  title: string;
  body: string;
  materials?: string[];
};

export const EXPERIMENT_STEPS: ExperimentStep[] = [
  {
    title: '先把纸巾轻轻打湿',
    body: '把纸巾放进透明杯，加入少量清水。\n让纸巾湿润，但不要积水。',
    materials: ['3–5颗绿豆', '1个透明杯', '2张纸巾', '少量清水'],
  },
  {
    title: '给种子安个家',
    body: '把绿豆轻轻放在湿纸巾上，\n每颗之间留一点空隙。',
  },
  {
    title: '等一等，观察小变化',
    body: '把杯子放在温暖、通风的位置。\n之后保持纸巾湿润，观察变化。',
  },
];

export const RECORD_STAGES = ['还没发芽', '冒出小芽', '长出叶子'];
