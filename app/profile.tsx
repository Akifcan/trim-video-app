import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledSafeAreaView = styled(SafeAreaView);

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <StyledView className="flex-1 p-5">
        <StyledText className="text-white text-4xl font-bold mb-2">Profile Screen</StyledText>
        <StyledText className="text-gray-400 text-base mb-8">Kullanıcı profil sayfası</StyledText>

        <StyledView className="bg-zinc-900 p-5 rounded-xl mb-8">
          <StyledText className="text-gray-400 text-sm mt-2">İsim:</StyledText>
          <StyledText className="text-white text-lg mb-2">Akif</StyledText>

          <StyledText className="text-gray-400 text-sm mt-2">Email:</StyledText>
          <StyledText className="text-white text-lg mb-2">akif@example.com</StyledText>
        </StyledView>

        <StyledView className="gap-4">
          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/settings')}
          >
            <StyledText className="text-white text-base font-semibold">Settings Git</StyledText>
          </StyledPressable>

          <StyledPressable
            className="bg-gray-600 p-4 rounded-xl items-center"
            onPress={() => router.back()}
          >
            <StyledText className="text-white text-base font-semibold">Geri Dön</StyledText>
          </StyledPressable>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}
