import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface VideoPlayerProps {
  duration: string;
  onPlay?: () => void;
}

export default function VideoPlayer({ duration, onPlay }: VideoPlayerProps) {
  const scale = useSharedValue(1);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  const playButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value * pulseScale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.9, { damping: 10, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  return (
    <AnimatedView
      className="w-full h-80 bg-gray-900 items-center justify-center"
      entering={FadeIn.duration(600)}
    >
      <AnimatedView className="items-center" entering={ZoomIn.delay(200).duration(600).springify()}>
        <AnimatedPressable
          className="bg-blue-600 w-20 h-20 rounded-full items-center justify-center mb-4"
          onPress={onPlay}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={playButtonStyle}
        >
          <Ionicons name="play" size={40} color="white" />
        </AnimatedPressable>
        <StyledView className="flex-row items-center bg-gray-800 px-3 py-2 rounded-full">
          <Ionicons name="time-outline" size={16} color="#9CA3AF" />
          <StyledText className="text-gray-400 text-sm ml-2">{duration}s</StyledText>
        </StyledView>
      </AnimatedView>
    </AnimatedView>
  );
}
