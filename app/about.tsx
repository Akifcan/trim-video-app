import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

export default function AboutScreen() {
  const router = useRouter();

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <StyledScrollView className="flex-1 p-5">
        <StyledText className="text-white text-4xl font-bold mb-2">About Screen</StyledText>
        <StyledText className="text-gray-400 text-base mb-8">Uygulama hakkında</StyledText>

        <StyledView className="bg-zinc-900 p-5 rounded-xl mb-5">
          <StyledText className="text-blue-500 text-xl font-bold mb-4">Uygulama Bilgileri</StyledText>
          <StyledText className="text-white text-sm mb-2">Versiyon: 1.0.0</StyledText>
          <StyledText className="text-white text-sm mb-2">Platform: React Native</StyledText>
          <StyledText className="text-white text-sm mb-2">Framework: Expo</StyledText>
        </StyledView>

        <StyledView className="bg-zinc-900 p-5 rounded-xl mb-5">
          <StyledText className="text-blue-500 text-xl font-bold mb-4">Açıklama</StyledText>
          <StyledText className="text-gray-300 text-sm leading-6">
            Bu uygulama Expo Router kullanarak oluşturulmuş demo bir projedir.
            Farklı sayfalar arasında geçiş yapabilir ve navigasyon sistemini test edebilirsiniz.
          </StyledText>
        </StyledView>

        <StyledView className="gap-4 mt-2 mb-8">
          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/')}
          >
            <StyledText className="text-white text-base font-semibold">Ana Sayfa Git</StyledText>
          </StyledPressable>

          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/profile')}
          >
            <StyledText className="text-white text-base font-semibold">Profile Git</StyledText>
          </StyledPressable>

          <StyledPressable
            className="bg-gray-600 p-4 rounded-xl items-center"
            onPress={() => router.back()}
          >
            <StyledText className="text-white text-base font-semibold">Geri Dön</StyledText>
          </StyledPressable>
        </StyledView>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
