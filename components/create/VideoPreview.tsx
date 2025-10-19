import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Video, ResizeMode } from 'expo-av';
import { useRef } from 'react';

const StyledView = styled(View);
const StyledText = styled(Text);
const AnimatedView = Animated.createAnimatedComponent(StyledView);

interface VideoPreviewProps {
  videoUri: string | null;
}

export default function VideoPreview({ videoUri }: VideoPreviewProps) {
  const videoRef = useRef<Video>(null);

  if (!videoUri) {
    return (
      <AnimatedView
        className="w-full h-80 bg-gray-900 rounded-xl items-center justify-center"
        entering={FadeIn.duration(600)}
      >
        <Ionicons name="videocam-off-outline" size={80} color="#4B5563" />
        <StyledText className="text-gray-400 text-base mt-4">
          No video selected
        </StyledText>
      </AnimatedView>
    );
  }

  return (
    <AnimatedView
      className="w-full h-80 bg-gray-900 rounded-xl overflow-hidden"
      entering={FadeIn.duration(600)}
    >
      <Video
        ref={videoRef}
        source={{ uri: videoUri }}
        style={{ width: '100%', height: '100%' }}
        resizeMode={ResizeMode.CONTAIN}
        isLooping
        shouldPlay={false}
        useNativeControls
      />
    </AnimatedView>
  );
}
