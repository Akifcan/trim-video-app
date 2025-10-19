import { View, Text, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

interface VideoActionsProps {
  onShare?: () => void;
  onDelete?: () => void;
}

export default function VideoActions({ onShare, onDelete }: VideoActionsProps) {
  return (
    <StyledView className="p-5 border-t border-gray-900">
      <StyledView className="flex-row gap-3">
        <StyledPressable
          className="flex-1 bg-gray-900 py-4 rounded-xl items-center border border-gray-800"
          onPress={onShare}
        >
          <Ionicons name="share-outline" size={20} color="white" />
          <StyledText className="text-white text-sm font-medium mt-1">Share</StyledText>
        </StyledPressable>

        <StyledPressable
          className="flex-1 bg-red-600 py-4 rounded-xl items-center"
          onPress={onDelete}
        >
          <Ionicons name="trash-outline" size={20} color="white" />
          <StyledText className="text-white text-sm font-medium mt-1">Delete</StyledText>
        </StyledPressable>
      </StyledView>
    </StyledView>
  );
}
