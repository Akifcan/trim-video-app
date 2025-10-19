import { View, Text, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledSafeAreaView = styled(SafeAreaView);

// Örnek video verileri (geçici)
const mockVideos = [
  {
    id: '1',
    name: 'Morning Thoughts',
    description: 'My thoughts about today morning',
    thumbnail: null,
    duration: 5,
    date: '2024-01-15',
  },
  {
    id: '2',
    name: 'Evening Reflection',
    description: 'Reflecting on the day events',
    thumbnail: null,
    duration: 5,
    date: '2024-01-14',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleVideoPress = (video: typeof mockVideos[0]) => {
    router.push({
      pathname: '/video',
      params: {
        id: video.id,
        name: video.name,
        description: video.description,
        duration: video.duration.toString(),
        date: video.date,
      },
    });
  };

  const renderVideoItem = ({ item }: { item: typeof mockVideos[0] }) => (
    <StyledPressable
      className="bg-gray-900 rounded-xl mb-4 overflow-hidden border border-gray-800"
      onPress={() => handleVideoPress(item)}
    >
      {/* Video Thumbnail Area */}
      <StyledView className="w-full h-48 bg-gray-800 items-center justify-center">
        <Ionicons name="play-circle-outline" size={64} color="#6B7280" />
      </StyledView>

      {/* Video Info */}
      <StyledView className="p-4">
        <StyledView className="flex-row items-center justify-between mb-2">
          <StyledText className="text-white text-lg font-bold flex-1">
            {item.name}
          </StyledText>
          <StyledView className="flex-row items-center bg-gray-800 px-2 py-1 rounded">
            <Ionicons name="time-outline" size={14} color="#9CA3AF" />
            <StyledText className="text-gray-400 text-xs ml-1">{item.duration}s</StyledText>
          </StyledView>
        </StyledView>

        <StyledText className="text-gray-400 text-sm mb-2" numberOfLines={2}>
          {item.description}
        </StyledText>

        <StyledView className="flex-row items-center">
          <Ionicons name="calendar-outline" size={14} color="#6B7280" />
          <StyledText className="text-gray-500 text-xs ml-1">{item.date}</StyledText>
        </StyledView>
      </StyledView>
    </StyledPressable>
  );

  const renderEmptyState = () => (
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

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      {/* Header */}
      <StyledView className="px-5 py-4 border-b border-gray-900">
        <StyledText className="text-white text-3xl font-bold">Video Diary</StyledText>
        <StyledText className="text-gray-400 text-sm mt-1">
          {mockVideos.length} {mockVideos.length === 1 ? 'entry' : 'entries'}
        </StyledText>
      </StyledView>

      {/* Video List */}
      <FlatList
        data={mockVideos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, flexGrow: 1 }}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Add Button */}
      <StyledPressable className="absolute bottom-8 right-5 bg-blue-600 w-16 h-16 rounded-full items-center justify-center shadow-lg">
        <Ionicons name="add" size={32} color="white" />
      </StyledPressable>
    </StyledSafeAreaView>
  );
}

