import VideoActions from '@/components/video/VideoActions';
import VideoDetailHeader from '@/components/video/VideoDetailHeader';
import VideoInfoSection from '@/components/video/VideoInfoSection';
import VideoMetadata from '@/components/video/VideoMetadata';
import VideoPlayer from '@/components/video/VideoPlayer';
import { deleteVideo } from '@/database/videoOperations';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { styled } from 'nativewind';
import { useState } from 'react';
import { Alert, Linking, ScrollView, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { queryClient } from './_layout';

const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

export default function VideoDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [_, setIsDeleting] = useState(false);

  const videoData = {
    id: params.id as string,
    name: params.name as string,
    description: params.description as string,
    duration: params.duration as string,
    date: params.date as string,
    videoUri: params.videoUri as string,
    thumbnailUri: params.thumbnailUri as string,
  };

  const handlePlay = () => {
    // Navigate to full-screen video player or play inline
    if (videoData.videoUri) {
      // For now, we'll show an alert with video info
      Alert.alert(
        'Play Video',
        `Playing: ${videoData.name}\nDuration: ${videoData.duration}s`,
        [
          {
            text: 'Open Video',
            onPress: () => {
              // Try to open the video with system player
              Linking.openURL(videoData.videoUri).catch(() => {
                Alert.alert('Error', 'Cannot play video at this time');
              });
            },
          },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    }
  };

  const handleShare = async () => {
    try {
      const result = await Share.share({
        title: videoData.name,
        message: `Check out my video: ${videoData.name}\n\n${videoData.description}\n\nDuration: ${videoData.duration}s`,
        url: videoData.videoUri, // On iOS, this will share the file
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity type:', result.activityType);
        } else {
          console.log('Video shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error) {
      console.error('Share error:', error);
      Alert.alert('Error', 'Failed to share video');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Video',
      `Are you sure you want to delete "${videoData.name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsDeleting(true);

              // Delete from database
              await deleteVideo(parseInt(videoData.id));

              // Invalidate queries to refresh the list
              queryClient.invalidateQueries({ queryKey: ['videos'] });

              Alert.alert('Success', 'Video deleted successfully', [
                {
                  text: 'OK',
                  onPress: () => router.back(),
                },
              ]);
            } catch (error) {
              console.error('Delete error:', error);
              Alert.alert('Error', 'Failed to delete video');
              setIsDeleting(false);
            }
          },
        },
      ]
    );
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
