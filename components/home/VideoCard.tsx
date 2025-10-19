import { Ionicons } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, {
    FadeInUp,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledImage = styled(Image);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

export default function VideoCard({ video, index, onPress }: VideoCardProps) {
  const scale = useSharedValue(1);
  const [imageError, setImageError] = useState(false);

  // Data transformations
  const formattedDuration = Math.floor(video.duration);
  const formattedDate = new Date(video.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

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

  const handlePress = () => {
    onPress(video);
  };

  return (
    <AnimatedPressable
      className="bg-gray-900 rounded-xl mb-4 overflow-hidden border border-gray-800"
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      entering={FadeInUp.delay(index * 100).duration(600).springify()}
      style={animatedStyle}
    >
      {/* Video Thumbnail Area */}
      <StyledView className="w-full h-48 bg-gray-800 items-center justify-center relative">
        {video.thumbnailUri && !imageError ? (
          <>
            <StyledImage
              source={{ uri: video.thumbnailUri }}
              className="w-full h-full"
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
            {/* Play overlay */}
            <StyledView className="absolute inset-0 items-center justify-center bg-black/30">
              <StyledView className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                <Ionicons name="play" size={32} color="white" />
              </StyledView>
            </StyledView>
          </>
        ) : (
          <StyledView className="w-full h-full items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
            <StyledView className="items-center">
              <Ionicons name="videocam-outline" size={48} color="#9CA3AF" />
              <StyledText className="text-gray-400 text-sm mt-2 font-medium">
                Video Thumbnail
              </StyledText>
              <StyledView className="mt-4 bg-white/10 backdrop-blur-sm rounded-full p-3">
                <Ionicons name="play" size={24} color="white" />
              </StyledView>
            </StyledView>
          </StyledView>
        )}
      </StyledView>

      {/* Video Info */}
      <StyledView className="p-4">
        <StyledView className="flex-row items-center justify-between mb-2">
          <StyledText className="text-white text-lg font-bold flex-1">
            {video.name}
          </StyledText>
          <StyledView className="flex-row items-center bg-gray-800 px-2 py-1 rounded">
            <Ionicons name="time-outline" size={14} color="#9CA3AF" />
            <StyledText className="text-gray-400 text-xs ml-1">{formattedDuration}s</StyledText>
          </StyledView>
        </StyledView>

        <StyledText className="text-gray-400 text-sm mb-2" numberOfLines={2}>
          {video.description}
        </StyledText>

        <StyledView className="flex-row items-center">
          <Ionicons name="calendar-outline" size={14} color="#6B7280" />
          <StyledText className="text-gray-500 text-xs ml-1">{formattedDate}</StyledText>
        </StyledView>
      </StyledView>
    </AnimatedPressable>
  );
}
