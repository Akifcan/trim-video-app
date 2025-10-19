import { View, Text, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 p-5">
        <Text className="text-white text-4xl font-bold mb-2">Settings Screen</Text>
        <Text className="text-gray-400 text-base mb-8">Ayarlar sayfası</Text>

        <View className="bg-zinc-900 rounded-xl mb-8">
          <View className="flex-row justify-between items-center p-5 border-b border-zinc-700">
            <Text className="text-white text-base">Bildirimler</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#767577', true: '#3b82f6' }}
              thumbColor={notifications ? '#fff' : '#f4f3f4'}
            />
          </View>

          <View className="flex-row justify-between items-center p-5">
            <Text className="text-white text-base">Dark Mode</Text>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#767577', true: '#3b82f6' }}
              thumbColor={darkMode ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>

        <View className="gap-4">
          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/about')}
          >
            <Text className="text-white text-base font-semibold">About Git</Text>
          </Pressable>

          <Pressable
            className="bg-gray-600 p-4 rounded-xl items-center"
            onPress={() => router.back()}
          >
            <Text className="text-white text-base font-semibold">Geri Dön</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
