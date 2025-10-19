import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledSafeAreaView = styled(SafeAreaView);

export default function HomeScreen() {
  const router = useRouter();

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <StyledView className="flex-1 p-5 items-center justify-center">
        <StyledText className="text-white text-4xl font-bold mb-2">Home Screen</StyledText>
        <StyledText className="text-gray-400 text-base mb-10">Ana sayfa hoşgeldiniz!</StyledText>

        <StyledView className="w-full gap-4">
          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/profile')}
          >
            <StyledText className="text-white text-base font-semibold">Profile Git</StyledText>
          </StyledPressable>

          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/settings')}
          >
            <StyledText className="text-white text-base font-semibold">Settings Git</StyledText>
          </StyledPressable>

          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/about')}
          >
            <StyledText className="text-white text-base font-semibold">About Git</StyledText>
          </StyledPressable>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}

