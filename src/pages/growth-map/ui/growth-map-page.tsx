import { Box } from '@gluestack-ui/themed';

import { useLessonHandler } from '@/src/features/lesson';
import { GrowthMapHeader } from '@/src/widgets/growth-map-header';
import { LessonsList } from '@/src/widgets/lessons-list';

import type { Lesson } from '@/src/entities/lesson';

type GrowthMapPageProps = {
  lessons: Lesson[];
};

export function GrowthMapPage({ lessons }: GrowthMapPageProps) {
  const { handleLessonPress } = useLessonHandler();

  return (
    <Box flex={1} bg="$background0">
      <GrowthMapHeader
        title="Карта развития"
        description="Пройдите уроки последовательно, чтобы открыть новые модули"
      />

      <LessonsList lessons={lessons} onLessonPress={handleLessonPress} />
    </Box>
  );
}
