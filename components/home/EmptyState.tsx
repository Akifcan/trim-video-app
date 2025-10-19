import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { useEffect } from 'react';

const StyledView = styled(View);
const StyledText = styled(Text);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);

export default function EmptyState() {
  const iconScale = useSharedValue(1);
  const iconRotation = useSharedValue(0);

  useEffect(() => {
    iconScale.value = withDelay(
      300,
      withRepeat(
        withSequence(
          withTiming(1.1, { duration: 1000 }),
          withTiming(1, { duration: 1000 })
        ),
        -1,
        true
      )
    );

    iconRotation.value = withDelay(
      300,
      withRepeat(
        withSequence(
          withTiming(-5, { duration: 1000 }),
          withTiming(5, { duration: 1000 })
        ),
        -1,
        true
      )
    );
  }, []);

  const iconAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: iconScale.value },
        { rotate: `${iconRotation.value}deg` },
      ],
    };
  });

  return (
    <AnimatedView
      className="flex-1 items-center justify-center px-8 mt-20"
      entering={FadeIn.duration(800)}
    >
      <Animated.View style={iconAnimatedStyle}>
        <Ionicons name="videocam-outline" size={80} color="#4B5563" />
      </Animated.View>
      <AnimatedText
        className="text-gray-400 text-lg font-semibold mt-4 text-center"
        entering={FadeInDown.delay(200).duration(600)}
      >
        No Video Diaries Yet
      </AnimatedText>
      <AnimatedText
        className="text-gray-500 text-sm mt-2 text-center"
        entering={FadeInDown.delay(400).duration(600)}
      >
        Tap the + button to create your first video diary
      </AnimatedText>
    </AnimatedView>
  );
}
