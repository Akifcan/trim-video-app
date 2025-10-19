import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { styled } from 'nativewind';
import VideoDetailHeader from '@/components/video/VideoDetailHeader';
import VideoPlayer from '@/components/video/VideoPlayer';
import VideoInfoSection from '@/components/video/VideoInfoSection';
import VideoMetadata from '@/components/video/VideoMetadata';
import VideoActions from '@/components/video/VideoActions';

const StyledScrollView = styled(ScrollView);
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

  const handlePlay = () => {
    // TODO: Play video
    console.log('Play video');
  };

  const handleShare = () => {
    // TODO: Share video
    console.log('Share video');
  };

  const handleDelete = () => {
    // TODO: Delete video
    console.log('Delete video');
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <VideoDetailHeader onBack={() => router.back()} />

      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <VideoPlayer duration={videoData.duration} onPlay={handlePlay} />
        <VideoInfoSection name={videoData.name} description={videoData.description} />
        <VideoMetadata
          date={videoData.date}
          duration={videoData.duration}
          id={videoData.id}
        />
      </StyledScrollView>

      <VideoActions onShare={handleShare} onDelete={handleDelete} />
    </StyledSafeAreaView>
  );
}
