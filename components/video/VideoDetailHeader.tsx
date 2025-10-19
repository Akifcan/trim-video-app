import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInLeft,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface VideoDetailHeaderProps {
  onBack: () => void;
}

export default function VideoDetailHeader({ onBack }: VideoDetailHeaderProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.85, { damping: 10, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  return (
    <AnimatedView
      className="flex-row items-center px-5 py-4 border-b border-gray-900"
      entering={FadeInDown.duration(500)}
    >
      <AnimatedPressable
        onPress={onBack}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className="mr-3"
        style={animatedStyle}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </AnimatedPressable>
      <AnimatedText
        className="text-white text-xl font-bold"
        entering={FadeInLeft.delay(100).duration(500)}
      >
        Video Details
      </AnimatedText>
    </AnimatedView>
  );
}
