import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface VideoActionsProps {
  onShare?: () => void;
  onDelete?: () => void;
}

export default function VideoActions({ onShare, onDelete }: VideoActionsProps) {
  const shareScale = useSharedValue(1);
  const deleteScale = useSharedValue(1);

  const shareButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: shareScale.value }],
    };
  });

  const deleteButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: deleteScale.value }],
    };
  });

  const handleSharePressIn = () => {
    shareScale.value = withSpring(0.95, { damping: 10, stiffness: 300 });
  };

  const handleSharePressOut = () => {
    shareScale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  const handleDeletePressIn = () => {
    deleteScale.value = withSpring(0.95, { damping: 10, stiffness: 300 });
  };

  const handleDeletePressOut = () => {
    deleteScale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  return (
    <AnimatedView
      className="p-5 border-t border-gray-900"
      entering={FadeInDown.delay(1100).duration(600)}
    >
      <StyledView className="flex-row gap-3">
        <AnimatedPressable
          className="flex-1 bg-gray-900 py-4 rounded-xl items-center border border-gray-800"
          onPress={onShare}
          onPressIn={handleSharePressIn}
          onPressOut={handleSharePressOut}
          style={shareButtonStyle}
        >
          <Ionicons name="share-outline" size={20} color="white" />
          <StyledText className="text-white text-sm font-medium mt-1">Share</StyledText>
        </AnimatedPressable>

        <AnimatedPressable
          className="flex-1 bg-red-600 py-4 rounded-xl items-center"
          onPress={onDelete}
          onPressIn={handleDeletePressIn}
          onPressOut={handleDeletePressOut}
          style={deleteButtonStyle}
        >
          <Ionicons name="trash-outline" size={20} color="white" />
          <StyledText className="text-white text-sm font-medium mt-1">Delete</StyledText>
        </AnimatedPressable>
      </StyledView>
    </AnimatedView>
  );
}
