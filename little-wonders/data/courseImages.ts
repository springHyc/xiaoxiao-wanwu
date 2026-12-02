import { ImageSourcePropType } from 'react-native';
import { taskImage as illustrationForTask } from './taskImages';

export { taskImage } from './taskImages';

export function courseImage(id: string): ImageSourcePropType | undefined {
  return illustrationForTask(id, 'story');
}

const QUESTION_IMAGES: Record<string, ImageSourcePropType[]> = {
  seed: [
    require('../assets/images/tasks/seed-quiz-1.jpg'),
    require('../assets/images/tasks/seed-quiz-2.jpg'),
    require('../assets/images/tasks/seed-quiz-3.jpg'),
  ],
};

export function questionImage(courseId: string, questionIndex: number): ImageSourcePropType | undefined {
  return QUESTION_IMAGES[courseId]?.[questionIndex] ?? illustrationForTask(courseId, 'quiz');
}
