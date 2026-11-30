import { ImageSourcePropType } from 'react-native';

// 课程封面图映射:字母 id -> 打包资源。
export const COURSE_IMAGES: Record<string, ImageSourcePropType> = {
  "air": require('../assets/images/covers/air.jpg'),
  "ant": require('../assets/images/covers/ant.jpg'),
  "balance": require('../assets/images/covers/balance.jpg'),
  "barter": require('../assets/images/covers/barter.jpg'),
  "bee": require('../assets/images/covers/bee.jpg'),
  "bird": require('../assets/images/covers/bird.jpg'),
  "brave": require('../assets/images/covers/brave.jpg'),
  "change": require('../assets/images/covers/change.jpg'),
  "clay": require('../assets/images/covers/clay.jpg'),
  "color": require('../assets/images/covers/color.jpg'),
  "compare": require('../assets/images/covers/compare.jpg'),
  "count": require('../assets/images/covers/count.jpg'),
  "daynight": require('../assets/images/covers/daynight.jpg'),
  "direction": require('../assets/images/covers/direction.jpg'),
  "emotion": require('../assets/images/covers/emotion.jpg'),
  "exercise": require('../assets/images/covers/exercise.jpg'),
  "eyes": require('../assets/images/covers/eyes.jpg'),
  "fish": require('../assets/images/covers/fish.jpg'),
  "float": require('../assets/images/covers/float.jpg'),
  "hands": require('../assets/images/covers/hands.jpg'),
  "hanzi": require('../assets/images/covers/hanzi.jpg'),
  "leaf": require('../assets/images/covers/leaf.jpg'),
  "magnet": require('../assets/images/covers/magnet.jpg'),
  "map": require('../assets/images/covers/map.jpg'),
  "measure": require('../assets/images/covers/measure.jpg'),
  "measureword": require('../assets/images/covers/measureword.jpg'),
  "mirror": require('../assets/images/covers/mirror.jpg'),
  "moon": require('../assets/images/covers/moon.jpg'),
  "order": require('../assets/images/covers/order.jpg'),
  "paper": require('../assets/images/covers/paper.jpg'),
  "patterns": require('../assets/images/covers/patterns.jpg'),
  "picture": require('../assets/images/covers/picture.jpg'),
  "plane": require('../assets/images/covers/plane.jpg'),
  "planet": require('../assets/images/covers/planet.jpg'),
  "poem": require('../assets/images/covers/poem.jpg'),
  "rainbow": require('../assets/images/covers/rainbow.jpg'),
  "rhyme": require('../assets/images/covers/rhyme.jpg'),
  "rhythm": require('../assets/images/covers/rhythm.jpg'),
  "root": require('../assets/images/covers/root.jpg'),
  "sea": require('../assets/images/covers/sea.jpg'),
  "season": require('../assets/images/covers/season.jpg'),
  "seed": require('../assets/images/covers/seed.jpg'),
  "share": require('../assets/images/covers/share.jpg'),
  "sleep": require('../assets/images/covers/sleep.jpg'),
  "sorry": require('../assets/images/covers/sorry.jpg'),
  "sort": require('../assets/images/covers/sort.jpg'),
  "sound": require('../assets/images/covers/sound.jpg'),
  "spring": require('../assets/images/covers/spring.jpg'),
  "star": require('../assets/images/covers/star.jpg'),
  "tear": require('../assets/images/covers/tear.jpg'),
  "time": require('../assets/images/covers/time.jpg'),
  "tower": require('../assets/images/covers/tower.jpg'),
  "veggie": require('../assets/images/covers/veggie.jpg'),
  "water": require('../assets/images/covers/water.jpg'),
  "winter": require('../assets/images/covers/winter.jpg'),
};

export function courseImage(id: string): ImageSourcePropType | undefined {
  return COURSE_IMAGES[id];
}

const QUESTION_IMAGES: Record<string, ImageSourcePropType[]> = {
  seed: [
    require('../assets/images/quiz/seed-wind.jpg'),
    require('../assets/images/quiz/seed-animal.jpg'),
    require('../assets/images/quiz/seed-sprout-v2.jpg'),
  ],
};

export function questionImage(courseId: string, questionIndex: number): ImageSourcePropType | undefined {
  return QUESTION_IMAGES[courseId]?.[questionIndex] ?? courseImage(courseId);
}
