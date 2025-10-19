import { Pressable } from 'react-native';
import { styled } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';

const StyledPressable = styled(Pressable);

interface AddButtonProps {
  onPress: () => void;
}

export default function AddButton({ onPress }: AddButtonProps) {
  return (
    <StyledPressable
      className="absolute bottom-8 right-5 bg-blue-600 w-16 h-16 rounded-full items-center justify-center shadow-lg"
      onPress={onPress}
    >
      <Ionicons name="add" size={32} color="white" />
    </StyledPressable>
  );
}
