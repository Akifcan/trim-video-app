import ActionButtons from '@/components/create/ActionButtons';
import MetadataForm from '@/components/create/MetadataForm';
import VideoPreview from '@/components/create/VideoPreview';
import VideoScrubber from '@/components/create/VideoScrubber';
import VideoDetailHeader from '@/components/video/VideoDetailHeader';
import { createVideo } from '@/database/videoOperations';
import { validateMetadata } from '@/utils/validation';
import { trimVideoWithExpoAV } from '@/utils/videoTrimming';
import { useMutation } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';
import { useState } from 'react';
import { Alert, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { queryClient } from './_layout';

const StyledSafeAreaView = styled(SafeAreaView);
const StyledView = styled(View);

export default function CreateVideoScreen() {
  const router = useRouter();
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(10);
  const [startTime, setStartTime] = useState<number>(0);
  const [endTime, setEndTime] = useState<number>(5);
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [thumbnailUri, setThumbnailUri] = useState<string | null>(null);
  const [isMetadataValid, setIsMetadataValid] = useState<boolean>(false);

  // Video trimming and saving mutation
  const trimMutation = useMutation({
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

      // Save to SQLite database with trimmed video
      const videoId = await createVideo({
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

      Alert.alert(
        'Success',
        'Video has been saved successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    },
    onError: (error) => {
      console.error('Video save error:', error);
      Alert.alert(
        'Error', 
        `Failed to save video: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`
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

  const handleCropVideo = async () => {
    try {
      console.log('Starting video crop process...', { videoUri, startTime, endTime, name, description });
      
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

      console.log('All validations passed, starting mutation...');
      
      trimMutation.mutate({
        videoUri,
        startTime,
        endTime,
        name: name.trim(),
        description: description.trim(),
        thumbnailUri,
      });
    } catch (error) {
      console.error('Error in handleCropVideo:', error);
      Alert.alert('Error', `Unexpected error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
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

  const canCrop = videoUri !== null && isMetadataValid && (endTime - startTime) <= 5;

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
            onCropVideo={handleCropVideo}
            isVideoSelected={videoUri !== null}
            isProcessing={trimMutation.isPending}
            canCrop={canCrop}
          />
        </StyledView>
      </KeyboardAwareScrollView>
    </StyledSafeAreaView>
  );
}
