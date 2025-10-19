import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { styled } from 'nativewind';
import { Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const AnimatedView = Animated.createAnimatedComponent(StyledView);

interface VideoScrubberProps {
  startTime: number;
  endTime: number;
  maxDuration: number;
  onStartTimeChange: (value: number) => void;
  onEndTimeChange: (value: number) => void;
}

export default function VideoScrubber({
  startTime,
  endTime,
  maxDuration,
  onStartTimeChange,
  onEndTimeChange,
}: VideoScrubberProps) {
  const selectedDuration = endTime - startTime;

  return (
    <AnimatedView
      className="bg-gray-900 rounded-xl p-5 border border-gray-800 mt-[30px]"
      entering={FadeInUp.delay(200).duration(600)}
    >
      <StyledView className="flex-row items-center mb-4">
        <Ionicons name="cut-outline" size={20} color="#3B82F6" />
        <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
          Video Trimming (5 seconds max)
        </StyledText>
      </StyledView>

      {/* Start Time Slider */}
      <StyledView className="mb-4">
        <StyledView className="flex-row justify-between items-center mb-2">
          <StyledText className="text-gray-400 text-sm">Start Time</StyledText>
          <StyledText className="text-white text-sm font-medium">
            {startTime.toFixed(1)}s
          </StyledText>
        </StyledView>
        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={0}
          maximumValue={Math.max(0, maxDuration - 5)}
          value={startTime}
          onValueChange={onStartTimeChange}
          minimumTrackTintColor="#3B82F6"
          maximumTrackTintColor="#374151"
          thumbTintColor="#3B82F6"
          step={0.1}
        />
      </StyledView>

      {/* End Time Slider */}
      <StyledView className="mb-4">
        <StyledView className="flex-row justify-between items-center mb-2">
          <StyledText className="text-gray-400 text-sm">End Time</StyledText>
          <StyledText className="text-white text-sm font-medium">
            {endTime.toFixed(1)}s
          </StyledText>
        </StyledView>
        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={startTime + 0.1}
          maximumValue={Math.min(startTime + 5, maxDuration)}
          value={endTime}
          onValueChange={onEndTimeChange}
          minimumTrackTintColor="#3B82F6"
          maximumTrackTintColor="#374151"
          thumbTintColor="#3B82F6"
          step={0.1}
        />
      </StyledView>

      {/* Duration Info */}
      <StyledView className="bg-gray-800 p-3 rounded-lg flex-row justify-between items-center">
        <StyledView className="flex-row items-center">
          <Ionicons name="time-outline" size={16} color="#9CA3AF" />
          <StyledText className="text-gray-400 text-sm ml-2">
            Selected Duration
          </StyledText>
        </StyledView>
        <StyledText
          className={`text-sm font-bold ${
            selectedDuration > 5 ? 'text-red-500' : 'text-green-500'
          }`}
        >
          {selectedDuration.toFixed(1)}s
        </StyledText>
      </StyledView>

      {selectedDuration > 5 && (
        <StyledView className="mt-2 bg-red-900/20 p-2 rounded-lg border border-red-800">
          <StyledText className="text-red-400 text-xs text-center">
            Maximum duration is 5 seconds
          </StyledText>
        </StyledView>
      )}
    </AnimatedView>
  );
}
