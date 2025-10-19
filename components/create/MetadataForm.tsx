import { validateField } from '@/utils/validation';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { styled } from 'nativewind';
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeInLeft, ZoomIn } from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledPressable = styled(Pressable);
const StyledImage = styled(Image);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface MetadataFormProps {
  name: string;
  description: string;
  thumbnailUri: string | null;
  onNameChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onThumbnailChange: (uri: string | null) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export default function MetadataForm({
  name,
  description,
  thumbnailUri,
  onNameChange,
  onDescriptionChange,
  onThumbnailChange,
  onValidationChange,
}: MetadataFormProps) {
  const [nameError, setNameError] = useState<string | null>(null);
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [nameTouched, setNameTouched] = useState(false);
  const [descriptionTouched, setDescriptionTouched] = useState(false);

  // Validate name field
  useEffect(() => {
    const validate = async () => {
      if (nameTouched || name.length > 0) {
        const error = await validateField('name', name);
        setNameError(error);
      }
    };
    validate();
  }, [name, nameTouched]);

  // Validate description field
  useEffect(() => {
    const validate = async () => {
      if (descriptionTouched || description.length > 0) {
        const error = await validateField('description', description);
        setDescriptionError(error);
      }
    };
    validate();
  }, [description, descriptionTouched]);

  // Notify parent of validation status
  useEffect(() => {
    const isValid = nameError === null && name.trim().length > 0 && thumbnailUri !== null;
    onValidationChange?.(isValid);
  }, [nameError, name, thumbnailUri, onValidationChange]);

  const handleNameChange = (value: string) => {
    onNameChange(value);
    if (!nameTouched) setNameTouched(true);
  };

  const handleDescriptionChange = (value: string) => {
    onDescriptionChange(value);
    if (!descriptionTouched) setDescriptionTouched(true);
  };

  const getInputBorderColor = (hasError: boolean, isTouched: boolean, value: string) => {
    if (!isTouched && value.length === 0) return 'border-gray-800';
    if (hasError) return 'border-red-600';
    if (value.length > 0) return 'border-green-600';
    return 'border-gray-800';
  };

  const handleSelectThumbnail = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission required', 'Please grant permission to access photo library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onThumbnailChange(result.assets[0].uri);
    }
  };

  const handleRemoveThumbnail = () => {
    Alert.alert(
      'Remove Thumbnail',
      'Are you sure you want to remove this thumbnail?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => onThumbnailChange(null) },
      ]
    );
  };

  return (
    <StyledView>
      {/* Thumbnail Picker */}
      <AnimatedView className="mb-4 mt-[10px]" entering={FadeInLeft.delay(300).duration(600)}>
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="image-outline" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Video Thumbnail
          </StyledText>
          <StyledText className="text-red-500 text-xs ml-1">*</StyledText>
        </StyledView>

        {thumbnailUri ? (
          <AnimatedView
            className="relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800"
            entering={ZoomIn.duration(400)}
          >
            <StyledImage
              source={{ uri: thumbnailUri }}
              className="w-full h-40"
              resizeMode="cover"
            />
            <StyledView className="absolute top-2 right-2 flex-row gap-2">
              <StyledPressable
                className="bg-gray-900/90 p-2 rounded-lg"
                onPress={handleSelectThumbnail}
              >
                <Ionicons name="swap-horizontal" size={20} color="white" />
              </StyledPressable>
              <StyledPressable
                className="bg-red-600/90 p-2 rounded-lg"
                onPress={handleRemoveThumbnail}
              >
                <Ionicons name="trash-outline" size={20} color="white" />
              </StyledPressable>
            </StyledView>
          </AnimatedView>
        ) : (
          <StyledView>
            <AnimatedPressable
              className="bg-gray-900 rounded-xl border-2 border-dashed border-red-600 h-40 items-center justify-center"
              onPress={handleSelectThumbnail}
              entering={FadeIn.duration(400)}
            >
              <Ionicons name="image-outline" size={48} color="#EF4444" />
              <StyledText className="text-gray-400 text-sm mt-2">
                Tap to select thumbnail
              </StyledText>
              <StyledText className="text-gray-500 text-xs mt-1">
                Recommended: 16:9 aspect ratio
              </StyledText>
            </AnimatedPressable>
            <StyledView className="mt-1">
              <AnimatedText className="text-red-500 text-xs" entering={FadeIn.duration(200)}>
                <Ionicons name="alert-circle" size={12} color="#EF4444" /> Thumbnail is required
              </AnimatedText>
            </StyledView>
          </StyledView>
        )}
      </AnimatedView>

      {/* Name Input */}
      <AnimatedView className="mb-4" entering={FadeInLeft.delay(400).duration(600)}>
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="text-outline" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Video Name
          </StyledText>
          <StyledText className="text-red-500 text-xs ml-1">*</StyledText>
        </StyledView>
        <StyledTextInput
          className={`bg-gray-900 text-white px-4 py-3 rounded-xl border ${getInputBorderColor(
            nameError !== null,
            nameTouched,
            name
          )}`}
          placeholder="Enter video name (min. 3 characters)"
          placeholderTextColor="#6B7280"
          value={name}
          onChangeText={handleNameChange}
          onBlur={() => setNameTouched(true)}
          maxLength={50}
        />
        <StyledView className="flex-row justify-between items-center mt-1">
          {nameError && nameTouched ? (
            <AnimatedText
              className="text-red-500 text-xs flex-1"
              entering={FadeIn.duration(200)}
            >
              <Ionicons name="alert-circle" size={12} color="#EF4444" /> {nameError}
            </AnimatedText>
          ) : name.length > 0 && !nameError ? (
            <AnimatedText
              className="text-green-500 text-xs flex-1"
              entering={FadeIn.duration(200)}
            >
              <Ionicons name="checkmark-circle" size={12} color="#10B981" /> Valid name
            </AnimatedText>
          ) : (
            <StyledView className="flex-1" />
          )}
          <StyledText className="text-gray-500 text-xs">{name.length}/50</StyledText>
        </StyledView>
      </AnimatedView>

      {/* Description Input */}
      <AnimatedView entering={FadeInLeft.delay(600).duration(600)}>
        <StyledView className="flex-row items-center mb-2">
          <Ionicons name="document-text-outline" size={20} color="#3B82F6" />
          <StyledText className="text-gray-400 text-xs ml-2 uppercase tracking-wider">
            Description
          </StyledText>
          <StyledText className="text-gray-500 text-xs ml-1">(Optional)</StyledText>
        </StyledView>
        <StyledTextInput
          className={`bg-gray-900 text-white px-4 py-3 rounded-xl border ${getInputBorderColor(
            descriptionError !== null,
            descriptionTouched,
            description
          )}`}
          placeholder="Enter video description (optional)"
          placeholderTextColor="#6B7280"
          value={description}
          onChangeText={handleDescriptionChange}
          onBlur={() => setDescriptionTouched(true)}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          maxLength={200}
        />
        <StyledView className="flex-row justify-between items-center mt-1">
          {descriptionError && descriptionTouched ? (
            <AnimatedText
              className="text-red-500 text-xs flex-1"
              entering={FadeIn.duration(200)}
            >
              <Ionicons name="alert-circle" size={12} color="#EF4444" /> {descriptionError}
            </AnimatedText>
          ) : description.length > 0 && !descriptionError ? (
            <AnimatedText
              className="text-green-500 text-xs flex-1"
              entering={FadeIn.duration(200)}
            >
              <Ionicons name="checkmark-circle" size={12} color="#10B981" /> Valid description
            </AnimatedText>
          ) : (
            <StyledView className="flex-1" />
          )}
          <StyledText className="text-gray-500 text-xs">{description.length}/200</StyledText>
        </StyledView>
      </AnimatedView>
    </StyledView>
  );
}
