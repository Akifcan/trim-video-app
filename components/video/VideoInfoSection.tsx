import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInLeft, FadeInRight } from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);

interface VideoInfoSectionProps {
  name: string;
  description: string;
}

export default function VideoInfoSection({ name, description }: VideoInfoSectionProps) {
  return (
    <StyledView className="p-5">
      {/* Title Section */}
      <AnimatedView className="mb-6" entering={FadeInLeft.delay(300).duration(600)}>
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="videocam" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Title
          </StyledText>
        </StyledView>
        <AnimatedText
          className="text-white text-2xl font-bold"
          entering={FadeInRight.delay(400).duration(600)}
        >
          {name}
        </AnimatedText>
      </AnimatedView>

      {/* Description Section */}
      <AnimatedView className="mb-6" entering={FadeInLeft.delay(500).duration(600)}>
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="document-text" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Description
          </StyledText>
        </StyledView>
        <AnimatedText
          className="text-gray-300 text-base leading-6"
          entering={FadeInRight.delay(600).duration(600)}
        >
          {description}
        </AnimatedText>
      </AnimatedView>
    </StyledView>
  );
}
