import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);

interface VideoListHeaderProps {
  videoCount: number;
}

export default function VideoListHeader({ videoCount }: VideoListHeaderProps) {
  return (
    <AnimatedView
      className="px-5 py-4 border-b border-gray-900"
      entering={FadeInDown.duration(600).springify()}
    >
      <AnimatedText
        className="text-white text-3xl font-bold"
        entering={FadeInRight.delay(100).duration(600).springify()}
      >
        Video Diary
      </AnimatedText>
      <AnimatedText
        className="text-gray-400 text-sm mt-1"
        entering={FadeInRight.delay(200).duration(600).springify()}
      >
        {videoCount} {videoCount === 1 ? 'entry' : 'entries'}
      </AnimatedText>
    </AnimatedView>
  );
}
