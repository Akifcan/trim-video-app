import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

interface VideoDetailHeaderProps {
  onBack: () => void;
}

export default function VideoDetailHeader({ onBack }: VideoDetailHeaderProps) {
  return (
    <StyledView className="flex-row items-center px-5 py-4 border-b border-gray-900">
      <StyledPressable onPress={onBack} className="mr-3">
        <Ionicons name="arrow-back" size={24} color="white" />
      </StyledPressable>
      <StyledText className="text-white text-xl font-bold">Video Details</StyledText>
    </StyledView>
  );
}
