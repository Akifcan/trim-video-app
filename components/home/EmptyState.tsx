import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);

export default function EmptyState() {
  return (
    <StyledView className="flex-1 items-center justify-center px-8 mt-20">
      <Ionicons name="videocam-outline" size={80} color="#4B5563" />
      <StyledText className="text-gray-400 text-lg font-semibold mt-4 text-center">
        No Video Diaries Yet
      </StyledText>
      <StyledText className="text-gray-500 text-sm mt-2 text-center">
        Tap the + button to create your first video diary
      </StyledText>
    </StyledView>
  );
}
