import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';
import VideoListHeader from '@/components/home/VideoListHeader';
import VideoCard from '@/components/home/VideoCard';
import EmptyState from '@/components/home/EmptyState';
import AddButton from '@/components/home/AddButton';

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

  const handleAddPress = () => {
    // TODO: Navigate to add video screen
    console.log('Add new video');
  };

  const renderVideoItem = ({ item, index }: { item: typeof mockVideos[0]; index: number }) => (
    <VideoCard
      id={item.id}
      name={item.name}
      description={item.description}
      duration={item.duration}
      date={item.date}
      index={index}
      onPress={() => handleVideoPress(item)}
    />
  );

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <VideoListHeader videoCount={mockVideos.length} />

      <FlatList
        data={mockVideos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, flexGrow: 1 }}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />

      <AddButton onPress={handleAddPress} />
    </StyledSafeAreaView>
  );
}

