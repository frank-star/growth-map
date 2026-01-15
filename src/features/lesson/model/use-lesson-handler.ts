import { LESSON_STATUS, type Lesson } from '@/src/entities/lesson';

export function useLessonHandler() {
  const handleLessonPress = (lesson: Lesson) => {
    if (lesson.status === LESSON_STATUS.ACTIVE) {
      console.log('Start lesson');
    }
  };

  const canStartLesson = (lesson: Lesson) =>
    lesson.status === LESSON_STATUS.ACTIVE;

  return {
    handleLessonPress,
    canStartLesson,
  };
}
