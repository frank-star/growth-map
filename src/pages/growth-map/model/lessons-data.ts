import { LESSON_STATUS, type Lesson } from '@/src/entities/lesson';

export const LESSONS_DATA: Lesson[] = [
  { id: 1, title: 'Welcome Journey', status: LESSON_STATUS.DONE },
  { id: 2, title: 'Переключение на себя', status: LESSON_STATUS.ACTIVE },
  { id: 3, title: 'Источник вдохновения', status: LESSON_STATUS.LOCKED },
  { id: 4, title: 'Пространство идей', status: LESSON_STATUS.LOCKED },
  { id: 5, title: 'Финальный тест', status: LESSON_STATUS.LOCKED },
];
