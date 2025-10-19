import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 p-5">
        <Text className="text-white text-4xl font-bold mb-2">Profile Screen</Text>
        <Text className="text-gray-400 text-base mb-8">Kullanıcı profil sayfası</Text>

        <View className="bg-zinc-900 p-5 rounded-xl mb-8">
          <Text className="text-gray-400 text-sm mt-2">İsim:</Text>
          <Text className="text-white text-lg mb-2">Akif</Text>

          <Text className="text-gray-400 text-sm mt-2">Email:</Text>
          <Text className="text-white text-lg mb-2">akif@example.com</Text>
        </View>

        <View className="gap-4">
          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/settings')}
          >
            <Text className="text-white text-base font-semibold">Settings Git</Text>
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
