import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface VideoCardProps {
  id: string;
  name: string;
  description: string;
  duration: number;
  date: string;
  index: number;
  onPress: () => void;
}

export default function VideoCard({
  name,
  description,
  duration,
  date,
  index,
  onPress,
}: VideoCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 10, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  return (
    <AnimatedPressable
      className="bg-gray-900 rounded-xl mb-4 overflow-hidden border border-gray-800"
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      entering={FadeInUp.delay(index * 100).duration(600).springify()}
      style={animatedStyle}
    >
      {/* Video Thumbnail Area */}
      <StyledView className="w-full h-48 bg-gray-800 items-center justify-center">
        <Ionicons name="play-circle-outline" size={64} color="#6B7280" />
      </StyledView>

      {/* Video Info */}
      <StyledView className="p-4">
        <StyledView className="flex-row items-center justify-between mb-2">
          <StyledText className="text-white text-lg font-bold flex-1">
            {name}
          </StyledText>
          <StyledView className="flex-row items-center bg-gray-800 px-2 py-1 rounded">
            <Ionicons name="time-outline" size={14} color="#9CA3AF" />
            <StyledText className="text-gray-400 text-xs ml-1">{duration}s</StyledText>
          </StyledView>
        </StyledView>

        <StyledText className="text-gray-400 text-sm mb-2" numberOfLines={2}>
          {description}
        </StyledText>

        <StyledView className="flex-row items-center">
          <Ionicons name="calendar-outline" size={14} color="#6B7280" />
          <StyledText className="text-gray-500 text-xs ml-1">{date}</StyledText>
        </StyledView>
      </StyledView>
    </AnimatedPressable>
  );
}
