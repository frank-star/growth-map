import { ScrollView, VStack } from '@gluestack-ui/themed';

import type { Lesson } from '@/src/entities/lesson';
import { LessonCard } from '@/src/widgets/lesson-card';

type LessonsListProps = {
  lessons: Lesson[];
  onLessonPress: (lesson: Lesson) => void;
};

export function LessonsList({ lessons, onLessonPress }: LessonsListProps) {
  return (
    <ScrollView flex={1} showsVerticalScrollIndicator={false}>
      <VStack pb="$5">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} onPress={onLessonPress} />
        ))}
      </VStack>
    </ScrollView>
  );
}
