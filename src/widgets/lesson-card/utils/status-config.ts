import { LESSON_STATUS, type LessonStatus } from '@/src/entities/lesson';
import { CheckCircleIcon, PlayIcon, LockIcon } from '@gluestack-ui/themed';

export function getStatusConfig(status: LessonStatus) {
  switch (status) {
    case LESSON_STATUS.DONE:
      return {
        bg: '$backgroundDarkSuccess',
        borderWidth: 1,
        icon: CheckCircleIcon,
        iconColor: '$green600',
        textColor: '$green600',
      };

    case LESSON_STATUS.ACTIVE:
      return {
        bg: '$blueGray900',
        borderColor: '$blue900',
        borderWidth: 1,
        icon: PlayIcon,
        iconColor: '$blue500',
        textColor: '$blue600',
      };

    case LESSON_STATUS.LOCKED:
      return {
        bg: '$gray100Dark',
        borderColor: '$coolGray800',
        borderWidth: 1,
        icon: LockIcon,
        iconColor: '$coolGray600',
        textColor: '$coolGray600',
        opacity: 0.7,
      };
  }
}
