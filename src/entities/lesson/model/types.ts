import { LESSON_STATUS } from '../const/status';

export type LessonStatus = (typeof LESSON_STATUS)[keyof typeof LESSON_STATUS];

export type Lesson = {
  id: number;
  title: string;
  status: LessonStatus;
};
