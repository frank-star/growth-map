import {
  Box,
  Text,
  Pressable,
  HStack,
  ChevronRightIcon,
  useToast,
  Toast,
  ToastTitle,
} from '@gluestack-ui/themed';
import type { Lesson } from '@/src/entities/lesson';
import { LESSON_STATUS } from '@/src/entities/lesson';
import { getStatusConfig } from '../utils/status-config';

type LessonCardProps = {
  lesson: Lesson;
  onPress: (lesson: Lesson) => void;
};

export function LessonCard({ lesson, onPress }: LessonCardProps) {
  const toast = useToast();

  const statusConfig = getStatusConfig(lesson.status);
  const IconComponent = statusConfig.icon;

  const handlePress = () => {
    if (lesson.status === LESSON_STATUS.LOCKED) {
      return toast.show({
        placement: 'top',
        render: ({ id }) => (
          <Toast nativeID={`toast-${id}`} variant="solid" action="error">
            <ToastTitle>Урок заблокирован</ToastTitle>
          </Toast>
        ),
      });
    }

    onPress(lesson);
  };

  return (
    <Pressable onPress={handlePress} mx="$4" my="$2">
      {({ pressed }) => (
        <Box
          bg={statusConfig.bg}
          borderColor={statusConfig.borderColor}
          borderWidth={statusConfig.borderWidth || 1}
          borderRadius="$xl"
          p="$4"
          opacity={pressed ? 0.7 : statusConfig.opacity || 1}
        >
          <HStack alignItems="center" gap="$3">
            <IconComponent size="lg" color={statusConfig.iconColor} />

            <Text
              flex={1}
              fontSize="$lg"
              fontWeight={
                lesson.status === LESSON_STATUS.ACTIVE ? '$bold' : '$semibold'
              }
              color={statusConfig.textColor}
            >
              {lesson.title}
            </Text>

            {lesson.status === LESSON_STATUS.ACTIVE && (
              <ChevronRightIcon size="md" color={statusConfig.iconColor} />
            )}
          </HStack>
        </Box>
      )}
    </Pressable>
  );
}
