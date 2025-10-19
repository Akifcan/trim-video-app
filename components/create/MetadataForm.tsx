import { useState, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInLeft, FadeIn } from 'react-native-reanimated';
import { validateField } from '@/utils/validation';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);

interface MetadataFormProps {
  name: string;
  description: string;
  onNameChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export default function MetadataForm({
  name,
  description,
  onNameChange,
  onDescriptionChange,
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
    const isValid = nameError === null && name.trim().length > 0;
    onValidationChange?.(isValid);
  }, [nameError, name, onValidationChange]);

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

  return (
    <StyledView>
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
