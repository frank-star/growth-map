import { VStack, Heading, Text } from '@gluestack-ui/themed';

type GrowthMapHeaderProps = {
  title: string;
  description: string;
};

export function GrowthMapHeader({ title, description }: GrowthMapHeaderProps) {
  return (
    <VStack pt="$16" pb="$4" px="$5" space="sm">
      <Heading size="2xl" color="$text900">
        {title}
      </Heading>

      <Text fontSize="$sm" color="$text600">
        {description}
      </Text>
    </VStack>
  );
}
