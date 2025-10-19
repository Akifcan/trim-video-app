import ActionButtons from '@/components/create/ActionButtons';
import MetadataForm from '@/components/create/MetadataForm';
import VideoPreview from '@/components/create/VideoPreview';
import VideoScrubber from '@/components/create/VideoScrubber';
import VideoDetailHeader from '@/components/video/VideoDetailHeader';
import { getVideoById, updateVideo } from '@/database/videoOperations';
import { validateMetadata } from '@/utils/validation';
import { trimVideoWithExpoAV } from '@/utils/videoTrimming';
import { useMutation, useQuery } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { styled } from 'nativewind';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { queryClient } from './_layout';

const StyledSafeAreaView = styled(SafeAreaView);
const StyledView = styled(View);

export default function EditVideoScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const videoId = parseInt(params.id as string);

  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(10);
  const [startTime, setStartTime] = useState<number>(0);
  const [endTime, setEndTime] = useState<number>(5);
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [thumbnailUri, setThumbnailUri] = useState<string | null>(null);
  const [isMetadataValid, setIsMetadataValid] = useState<boolean>(false);

  // Fetch video data
  const { data: videoData, isLoading } = useQuery({
    queryKey: ['video', videoId],
    queryFn: () => getVideoById(videoId),
    enabled: !!videoId,
  });

  // Load video data when fetched
  useEffect(() => {
    if (videoData) {
      setVideoUri(videoData.videoUri);
      setVideoDuration(videoData.duration);
      setStartTime(videoData.startTime || 0);
      setEndTime(videoData.endTime || videoData.duration);
      setName(videoData.name);
      setDescription(videoData.description);
      setThumbnailUri(videoData.thumbnailUri);
      setIsMetadataValid(true); // Assume existing data is valid
    }
  }, [videoData]);

  // Video updating mutation
  const updateMutation = useMutation({
    mutationFn: async (params: {
      videoUri: string;
      startTime: number;
      endTime: number;
      name: string;
      description: string;
      thumbnailUri: string;
    }) => {
      // Trim the video using our custom trimming function
      const trimResult = await trimVideoWithExpoAV({
        videoUri: params.videoUri,
        startTime: params.startTime,
        endTime: params.endTime,
      });

      // Update video in SQLite database with trimmed video
      await updateVideo(videoId, {
        name: params.name,
        description: params.description,
        videoUri: trimResult.trimmedVideoUri,
        thumbnailUri: trimResult.thumbnailUri,
        duration: trimResult.duration,
        startTime: params.startTime,
        endTime: params.endTime,
      });

      return {
        id: videoId,
        name: params.name,
        description: params.description,
        duration: trimResult.duration,
        videoUri: trimResult.trimmedVideoUri,
        thumbnailUri: trimResult.thumbnailUri,
      };
    },
    onSuccess: (data) => {
      // Invalidate queries to refresh the video list
      queryClient.invalidateQueries({ queryKey: ['videos'] });
      queryClient.invalidateQueries({ queryKey: ['video', videoId] });

      Alert.alert(
        'Success',
        'Video has been updated successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    },
    onError: (error) => {
      console.error('Video update error:', error);
      Alert.alert(
        'Error', 
        `Failed to update video: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`
      );
    },
  });

  const selectVideo = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission required', 'Please grant permission to access media library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      const video = result.assets[0];
      setVideoUri(video.uri);

      // Set duration from video if available, otherwise use default
      if (video.duration) {
        const durationInSeconds = video.duration / 1000;
        setVideoDuration(durationInSeconds);
        setStartTime(0);
        setEndTime(Math.min(5, durationInSeconds));
      }
    }
  };

  const handleUpdateVideo = async () => {
    if (!videoUri) {
      Alert.alert('Error', 'Please select a video first');
      return;
    }

    if (!thumbnailUri) {
      Alert.alert('Error', 'Please select a thumbnail image');
      return;
    }

    // Validate metadata using Yup
    const validationErrors = await validateMetadata(name, description);
    if (validationErrors.length > 0) {
      const errorMessages = validationErrors.map((err) => err.message).join('\n');
      Alert.alert('Validation Error', errorMessages);
      return;
    }

    const duration = endTime - startTime;
    if (duration > 5) {
      Alert.alert('Error', 'Selected duration must be 5 seconds or less');
      return;
    }

    if (duration < 0.1) {
      Alert.alert('Error', 'Selected duration is too short');
      return;
    }

    updateMutation.mutate({
      videoUri,
      startTime,
      endTime,
      name: name.trim(),
      description: description.trim(),
      thumbnailUri,
    });
  };

  const handleStartTimeChange = (value: number) => {
    setStartTime(value);
    // Adjust end time if necessary to maintain max 5 seconds
    if (endTime - value > 5) {
      setEndTime(value + 5);
    }
  };

  const handleEndTimeChange = (value: number) => {
    setEndTime(value);
  };

  const handleValidationChange = (isValid: boolean) => {
    setIsMetadataValid(isValid);
  };

  const canUpdate = videoUri !== null && isMetadataValid && (endTime - startTime) <= 5;

  if (isLoading) {
    return (
      <StyledSafeAreaView className="flex-1 bg-black">
        <VideoDetailHeader onBack={() => router.back()} />
        <StyledView className="flex-1 items-center justify-center">
          <StyledView className="text-white text-lg">Loading video...</StyledView>
        </StyledView>
      </StyledSafeAreaView>
    );
  }

  if (!videoData) {
    return (
      <StyledSafeAreaView className="flex-1 bg-black">
        <VideoDetailHeader onBack={() => router.back()} />
        <StyledView className="flex-1 items-center justify-center">
          <StyledView className="text-white text-lg">Video not found</StyledView>
        </StyledView>
      </StyledSafeAreaView>
    );
  }

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <VideoDetailHeader onBack={() => router.back()} />

      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
      >
        {/* Video Preview */}
        <VideoPreview videoUri={videoUri} />

        <StyledView className="mt-5 gap-5">
          {/* Video Scrubber - Only show when video is selected */}
          {videoUri && (
            <VideoScrubber
              startTime={startTime}
              endTime={endTime}
              maxDuration={videoDuration}
              onStartTimeChange={handleStartTimeChange}
              onEndTimeChange={handleEndTimeChange}
            />
          )}

          {/* Metadata Form - Only show when video is selected */}
          {videoUri && (
            <MetadataForm
              name={name}
              description={description}
              thumbnailUri={thumbnailUri}
              onNameChange={setName}
              onDescriptionChange={setDescription}
              onThumbnailChange={setThumbnailUri}
              onValidationChange={handleValidationChange}
            />
          )}

          {/* Action Buttons */}
          <ActionButtons
            onSelectVideo={selectVideo}
            onCropVideo={handleUpdateVideo}
            isVideoSelected={videoUri !== null}
            isProcessing={updateMutation.isPending}
            canCrop={canUpdate}
            buttonText="Update Video"
          />
        </StyledView>
      </KeyboardAwareScrollView>
    </StyledSafeAreaView>
  );
}
