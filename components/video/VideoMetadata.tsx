import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, SlideInRight } from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const AnimatedView = Animated.createAnimatedComponent(StyledView);

interface VideoMetadataProps {
  date: string;
  duration: string;
  id: string;
}

export default function VideoMetadata({ date, duration, id }: VideoMetadataProps) {
  return (
    <AnimatedView
      className="bg-gray-900 rounded-xl p-4 border border-gray-800 mx-5"
      entering={FadeInUp.delay(700).duration(600).springify()}
    >
      <StyledView className="flex-row items-center mb-3">
        <Ionicons name="information-circle" size={20} color="#3B82F6" />
        <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
          Metadata
        </StyledText>
      </StyledView>

      <StyledView className="space-y-3">
        {/* Date */}
        <AnimatedView
          className="flex-row items-center py-2"
          entering={SlideInRight.delay(800).duration(500)}
        >
          <Ionicons name="calendar-outline" size={18} color="#6B7280" />
          <StyledText className="text-gray-400 text-sm ml-3 flex-1">
            Created Date
          </StyledText>
          <StyledText className="text-white text-sm font-medium">{date}</StyledText>
        </AnimatedView>

        {/* Duration */}
        <AnimatedView
          className="flex-row items-center py-2 border-t border-gray-800"
          entering={SlideInRight.delay(900).duration(500)}
        >
          <Ionicons name="time-outline" size={18} color="#6B7280" />
          <StyledText className="text-gray-400 text-sm ml-3 flex-1">Duration</StyledText>
          <StyledText className="text-white text-sm font-medium">
            {duration} seconds
          </StyledText>
        </AnimatedView>

        {/* ID */}
        <AnimatedView
          className="flex-row items-center py-2 border-t border-gray-800"
          entering={SlideInRight.delay(1000).duration(500)}
        >
          <Ionicons name="finger-print-outline" size={18} color="#6B7280" />
          <StyledText className="text-gray-400 text-sm ml-3 flex-1">Video ID</StyledText>
          <StyledText className="text-white text-sm font-medium">#{id}</StyledText>
        </AnimatedView>
      </StyledView>
    </AnimatedView>
  );
}
