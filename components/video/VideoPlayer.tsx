import { Ionicons } from '@expo/vector-icons';
import { AVPlaybackStatus, ResizeMode, Video } from 'expo-av';
import { styled } from 'nativewind';
import { useEffect, useRef, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledImage = styled(Image);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

export default function VideoPlayer({ duration, videoUri, thumbnailUri, onPlay }: VideoPlayerProps) {
  const scale = useSharedValue(1);
  const pulseScale = useSharedValue(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef<Video>(null);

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

  const handlePlayPause = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
        setIsPlaying(false);
      } else {
        await videoRef.current.playAsync();
        setIsPlaying(true);
      }
    }
  };

  const handleVideoPress = () => {
    setShowControls(!showControls);
  };

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
    }
  };

  return (
    <AnimatedView
      className="w-full h-80 bg-gray-900 items-center justify-center relative"
      entering={FadeIn.duration(600)}
    >
      {videoUri ? (
        <StyledView className="w-full h-full relative">
          <StyledPressable 
            className="w-full h-full"
            onPress={handleVideoPress}
          >
            <Video
              ref={videoRef}
              source={{ uri: videoUri }}
              style={{ width: '100%', height: '100%' }}
              resizeMode={ResizeMode.CONTAIN}
              shouldPlay={false}
              isLooping={false}
              onPlaybackStatusUpdate={onPlaybackStatusUpdate}
            />
          </StyledPressable>
          
          {/* Thumbnail overlay when not playing */}
          {!isPlaying && thumbnailUri && (
            <StyledView className="absolute inset-0">
              <StyledImage
                source={{ uri: thumbnailUri }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </StyledView>
          )}
          
          {showControls && (
            <AnimatedView 
              className="absolute bg-black/30"
              style={{ 
                top: '50%', 
                left: '50%', 
                transform: [{ translateY: -50 }, { translateX: -50 }] 
              }}
              entering={FadeIn.duration(200)}
            >
              <AnimatedPressable
                className="bg-blue-600 w-20 h-20 rounded-full items-center justify-center mb-4"
                onPress={handlePlayPause}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={playButtonStyle}
              >
                <Ionicons 
                  name={isPlaying ? "pause" : "play"} 
                  size={40} 
                  color="white" 
                />
              </AnimatedPressable>
              <StyledView className="flex-row items-center justify-center bg-gray-800 px-3 py-2 rounded-full">
                <Ionicons name="time-outline" size={16} color="#9CA3AF" />
                <StyledText className="text-gray-400 text-sm ml-2">{duration}s</StyledText>
              </StyledView>
            </AnimatedView>
          )}
        </StyledView>
      ) : (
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
      )}
    </AnimatedView>
  );
}
