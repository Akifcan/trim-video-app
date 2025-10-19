import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 p-5 items-center justify-center">
        <Text className="text-white text-4xl font-bold mb-2">Home Screen</Text>
        <Text className="text-gray-400 text-base mb-10">Ana sayfa hoşgeldiniz!</Text>

        <View className="w-full gap-4">
          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/profile')}
          >
            <Text className="text-white text-base font-semibold">Profile Git</Text>
          </Pressable>

          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/settings')}
          >
            <Text className="text-white text-base font-semibold">Settings Git</Text>
          </Pressable>

          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/about')}
          >
            <Text className="text-white text-base font-semibold">About Git</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

