import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);

interface VideoInfoSectionProps {
  name: string;
  description: string;
}

export default function VideoInfoSection({ name, description }: VideoInfoSectionProps) {
  return (
    <StyledView className="p-5">
      {/* Title Section */}
      <StyledView className="mb-6">
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="videocam" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Title
          </StyledText>
        </StyledView>
        <StyledText className="text-white text-2xl font-bold">{name}</StyledText>
      </StyledView>

      {/* Description Section */}
      <StyledView className="mb-6">
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="document-text" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Description
          </StyledText>
        </StyledView>
        <StyledText className="text-gray-300 text-base leading-6">
          {description}
        </StyledText>
      </StyledView>
    </StyledView>
  );
}
