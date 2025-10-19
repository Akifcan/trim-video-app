import { View, Text } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface VideoListHeaderProps {
  videoCount: number;
}

export default function VideoListHeader({ videoCount }: VideoListHeaderProps) {
  return (
    <StyledView className="px-5 py-4 border-b border-gray-900">
      <StyledText className="text-white text-3xl font-bold">Video Diary</StyledText>
      <StyledText className="text-gray-400 text-sm mt-1">
        {videoCount} {videoCount === 1 ? 'entry' : 'entries'}
      </StyledText>
    </StyledView>
  );
}
