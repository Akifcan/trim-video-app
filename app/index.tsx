import { FlatList, ActivityIndicator, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';
import VideoListHeader from '@/components/home/VideoListHeader';
import VideoCard from '@/components/home/VideoCard';
import EmptyState from '@/components/home/EmptyState';
import AddButton from '@/components/home/AddButton';
import { useQuery } from '@tanstack/react-query';
import { getAllVideos } from '@/database/videoOperations';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { queryClient } from './_layout';

const StyledSafeAreaView = styled(SafeAreaView);
const StyledView = styled(View);
const StyledText = styled(Text);

export default function HomeScreen() {
  const router = useRouter();

  // Fetch videos from database
  const { data: videos = [], isLoading, error, refetch } = useQuery({
    queryKey: ['videos'],
    queryFn: getAllVideos,
  });

  // Refetch when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleVideoPress = (video: typeof videos[0]) => {
    router.push({
      pathname: '/video',
      params: {
        id: video.id.toString(),
        name: video.name,
        description: video.description,
        duration: video.duration.toString(),
        date: new Date(video.createdAt).toISOString().split('T')[0],
        thumbnailUri: video.thumbnailUri,
        videoUri: video.videoUri,
      },
    });
  };

  const handleAddPress = () => {
    router.push('/create');
  };

  const renderVideoItem = ({ item, index }: { item: typeof videos[0]; index: number }) => (
    <VideoCard
      id={item.id.toString()}
      name={item.name}
      description={item.description}
      duration={item.duration}
      date={new Date(item.createdAt).toISOString().split('T')[0]}
      index={index}
      onPress={() => handleVideoPress(item)}
    />
  );

  if (isLoading) {
    return (
      <StyledSafeAreaView className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#3B82F6" />
        <StyledText className="text-gray-400 mt-4">Loading videos...</StyledText>
      </StyledSafeAreaView>
    );
  }

  if (error) {
    return (
      <StyledSafeAreaView className="flex-1 bg-black items-center justify-center">
        <StyledText className="text-red-500 text-center px-8">
          Error loading videos. Please try again.
        </StyledText>
      </StyledSafeAreaView>
    );
  }

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <VideoListHeader videoCount={videos.length} />

      <FlatList
        data={videos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 20, flexGrow: 1 }}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />

      <AddButton onPress={handleAddPress} />
    </StyledSafeAreaView>
  );
}

