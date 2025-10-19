import { View, Text, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledSafeAreaView = styled(SafeAreaView);

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <StyledSafeAreaView className="flex-1 bg-black">
      <StyledView className="flex-1 p-5">
        <StyledText className="text-white text-4xl font-bold mb-2">Settings Screen</StyledText>
        <StyledText className="text-gray-400 text-base mb-8">Ayarlar sayfası</StyledText>

        <StyledView className="bg-zinc-900 rounded-xl mb-8">
          <StyledView className="flex-row justify-between items-center p-5 border-b border-zinc-700">
            <StyledText className="text-white text-base">Bildirimler</StyledText>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#767577', true: '#3b82f6' }}
              thumbColor={notifications ? '#fff' : '#f4f3f4'}
            />
          </StyledView>

          <StyledView className="flex-row justify-between items-center p-5">
            <StyledText className="text-white text-base">Dark Mode</StyledText>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#767577', true: '#3b82f6' }}
              thumbColor={darkMode ? '#fff' : '#f4f3f4'}
            />
          </StyledView>
        </StyledView>

        <StyledView className="gap-4">
          <StyledPressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/about')}
          >
            <StyledText className="text-white text-base font-semibold">About Git</StyledText>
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
