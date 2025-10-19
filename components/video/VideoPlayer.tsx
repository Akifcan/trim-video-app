import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

interface VideoPlayerProps {
  duration: string;
  onPlay?: () => void;
}

export default function VideoPlayer({ duration, onPlay }: VideoPlayerProps) {
  return (
    <StyledView className="w-full h-80 bg-gray-900 items-center justify-center">
      <StyledView className="items-center">
        <StyledPressable
          className="bg-blue-600 w-20 h-20 rounded-full items-center justify-center mb-4"
          onPress={onPlay}
        >
          <Ionicons name="play" size={40} color="white" />
        </StyledPressable>
        <StyledView className="flex-row items-center bg-gray-800 px-3 py-2 rounded-full">
          <Ionicons name="time-outline" size={16} color="#9CA3AF" />
          <StyledText className="text-gray-400 text-sm ml-2">{duration}s</StyledText>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
