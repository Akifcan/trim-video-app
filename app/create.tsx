import { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';
import * as ImagePicker from 'expo-image-picker';
import { useMutation } from '@tanstack/react-query';
import VideoDetailHeader from '@/components/video/VideoDetailHeader';
import VideoPreview from '@/components/create/VideoPreview';
import VideoScrubber from '@/components/create/VideoScrubber';
import MetadataForm from '@/components/create/MetadataForm';
import ActionButtons from '@/components/create/ActionButtons';
import { validateMetadata } from '@/utils/validation';

const StyledScrollView = styled(ScrollView);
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
  const [isMetadataValid, setIsMetadataValid] = useState<boolean>(false);

  // Video trimming mutation
  const trimMutation = useMutation({
    mutationFn: async (params: {
      videoUri: string;
      startTime: number;
      endTime: number;
      name: string;
      description: string;
    }) => {
      // Simulating video trimming - Replace with actual expo-trim-video implementation
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // TODO: Implement actual video trimming with expo-trim-video
      // const trimmedVideo = await trimVideo({
      //   videoUri: params.videoUri,
      //   startTime: params.startTime,
      //   endTime: params.endTime,
      // });

      return {
        id: Date.now().toString(),
        name: params.name,
        description: params.description,
        duration: params.endTime - params.startTime,
        date: new Date().toISOString().split('T')[0],
        uri: params.videoUri, // Replace with trimmed video URI
      };
    },
    onSuccess: (data) => {
      Alert.alert(
        'Success',
        'Video has been cropped and saved successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to process video. Please try again.');
      console.error('Video trim error:', error);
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
    if (!videoUri) {
      Alert.alert('Error', 'Please select a video first');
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

    trimMutation.mutate({
      videoUri,
      startTime,
      endTime,
      name: name.trim(),
      description: description.trim(),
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

  const canCrop = videoUri !== null && isMetadataValid && (endTime - startTime) <= 5;

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <VideoDetailHeader onBack={() => router.back()} />

      <StyledScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20 }}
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
              onNameChange={setName}
              onDescriptionChange={setDescription}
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
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
