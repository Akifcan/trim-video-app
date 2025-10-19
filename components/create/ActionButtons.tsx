import { View, Text, Pressable, ActivityIndicator } from 'react-native';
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
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface ActionButtonsProps {
  onSelectVideo: () => void;
  onCropVideo: () => void;
  isVideoSelected: boolean;
  isProcessing: boolean;
  canCrop: boolean;
}

export default function ActionButtons({
  onSelectVideo,
  onCropVideo,
  isVideoSelected,
  isProcessing,
  canCrop,
}: ActionButtonsProps) {
  const selectScale = useSharedValue(1);
  const cropScale = useSharedValue(1);

  const selectButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: selectScale.value }],
    };
  });

  const cropButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: cropScale.value }],
    };
  });

  const handleSelectPressIn = () => {
    selectScale.value = withSpring(0.95, { damping: 10, stiffness: 300 });
  };

  const handleSelectPressOut = () => {
    selectScale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  const handleCropPressIn = () => {
    if (canCrop && !isProcessing) {
      cropScale.value = withSpring(0.95, { damping: 10, stiffness: 300 });
    }
  };

  const handleCropPressOut = () => {
    cropScale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  return (
    <AnimatedView
      className="gap-3"
      entering={FadeInUp.delay(800).duration(600)}
    >
      {!isVideoSelected && (
        <AnimatedPressable
          className="bg-blue-600 py-4 rounded-xl items-center flex-row justify-center"
          onPress={onSelectVideo}
          onPressIn={handleSelectPressIn}
          onPressOut={handleSelectPressOut}
          style={selectButtonStyle}
        >
          <Ionicons name="videocam-outline" size={24} color="white" />
          <StyledText className="text-white text-base font-semibold ml-2">
            Select Video
          </StyledText>
        </AnimatedPressable>
      )}

      {isVideoSelected && (
        <AnimatedView className="gap-3" entering={FadeInUp.duration(400)}>
          <AnimatedPressable
            className={`py-4 rounded-xl items-center flex-row justify-center ${
              canCrop && !isProcessing
                ? 'bg-green-600'
                : 'bg-gray-700 opacity-50'
            }`}
            onPress={onCropVideo}
            onPressIn={handleCropPressIn}
            onPressOut={handleCropPressOut}
            disabled={!canCrop || isProcessing}
            style={cropButtonStyle}
          >
            {isProcessing ? (
              <>
                <ActivityIndicator color="white" size="small" />
                <StyledText className="text-white text-base font-semibold ml-2">
                  Processing...
                </StyledText>
              </>
            ) : (
              <>
                <Ionicons name="checkmark-circle-outline" size={24} color="white" />
                <StyledText className="text-white text-base font-semibold ml-2">
                  Crop & Save Video
                </StyledText>
              </>
            )}
          </AnimatedPressable>

          <AnimatedPressable
            className="bg-gray-900 py-4 rounded-xl items-center flex-row justify-center border border-gray-800"
            onPress={onSelectVideo}
            onPressIn={handleSelectPressIn}
            onPressOut={handleSelectPressOut}
            disabled={isProcessing}
            style={selectButtonStyle}
          >
            <Ionicons name="refresh-outline" size={20} color="white" />
            <StyledText className="text-white text-sm font-medium ml-2">
              Select Different Video
            </StyledText>
          </AnimatedPressable>
        </AnimatedView>
      )}
    </AnimatedView>
  );
}
