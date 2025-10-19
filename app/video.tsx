import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);
const StyledPressable = styled(Pressable);
const StyledSafeAreaView = styled(SafeAreaView);

export default function VideoDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const videoData = {
    id: params.id as string,
    name: params.name as string,
    description: params.description as string,
    duration: params.duration as string,
    date: params.date as string,
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      {/* Header */}
      <StyledView className="flex-row items-center px-5 py-4 border-b border-gray-900">
        <StyledPressable onPress={() => router.back()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="white" />
        </StyledPressable>
        <StyledText className="text-white text-xl font-bold">Video Details</StyledText>
      </StyledView>

      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Video Player Area */}
        <StyledView className="w-full h-80 bg-gray-900 items-center justify-center">
          <StyledView className="items-center">
            <StyledPressable className="bg-blue-600 w-20 h-20 rounded-full items-center justify-center mb-4">
              <Ionicons name="play" size={40} color="white" />
            </StyledPressable>
            <StyledView className="flex-row items-center bg-gray-800 px-3 py-2 rounded-full">
              <Ionicons name="time-outline" size={16} color="#9CA3AF" />
              <StyledText className="text-gray-400 text-sm ml-2">
                {videoData.duration}s
              </StyledText>
            </StyledView>
          </StyledView>
        </StyledView>

        {/* Video Information */}
        <StyledView className="p-5">
          {/* Title Section */}
          <StyledView className="mb-6">
            <StyledView className="flex-row items-center mb-2">
              <Ionicons name="videocam" size={20} color="#3B82F6" />
              <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
                Title
              </StyledText>
            </StyledView>
            <StyledText className="text-white text-2xl font-bold">
              {videoData.name}
            </StyledText>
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
              {videoData.description}
            </StyledText>
          </StyledView>

          {/* Metadata Section */}
          <StyledView className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <StyledView className="flex-row items-center mb-3">
              <Ionicons name="information-circle" size={20} color="#3B82F6" />
              <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
                Metadata
              </StyledText>
            </StyledView>

            <StyledView className="space-y-3">
              {/* Date */}
              <StyledView className="flex-row items-center py-2">
                <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                <StyledText className="text-gray-400 text-sm ml-3 flex-1">
                  Created Date
                </StyledText>
                <StyledText className="text-white text-sm font-medium">
                  {videoData.date}
                </StyledText>
              </StyledView>

              {/* Duration */}
              <StyledView className="flex-row items-center py-2 border-t border-gray-800">
                <Ionicons name="time-outline" size={18} color="#6B7280" />
                <StyledText className="text-gray-400 text-sm ml-3 flex-1">
                  Duration
                </StyledText>
                <StyledText className="text-white text-sm font-medium">
                  {videoData.duration} seconds
                </StyledText>
              </StyledView>

              {/* ID */}
              <StyledView className="flex-row items-center py-2 border-t border-gray-800">
                <Ionicons name="finger-print-outline" size={18} color="#6B7280" />
                <StyledText className="text-gray-400 text-sm ml-3 flex-1">
                  Video ID
                </StyledText>
                <StyledText className="text-white text-sm font-medium">
                  #{videoData.id}
                </StyledText>
              </StyledView>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledScrollView>

      {/* Action Buttons */}
      <StyledView className="p-5 border-t border-gray-900">
        <StyledView className="flex-row gap-3">
          <StyledPressable className="flex-1 bg-gray-900 py-4 rounded-xl items-center border border-gray-800">
            <Ionicons name="share-outline" size={20} color="white" />
            <StyledText className="text-white text-sm font-medium mt-1">Share</StyledText>
          </StyledPressable>

          <StyledPressable className="flex-1 bg-red-600 py-4 rounded-xl items-center">
            <Ionicons name="trash-outline" size={20} color="white" />
            <StyledText className="text-white text-sm font-medium mt-1">Delete</StyledText>
          </StyledPressable>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}
