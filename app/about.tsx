import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1 p-5">
        <Text className="text-white text-4xl font-bold mb-2">About Screen</Text>
        <Text className="text-gray-400 text-base mb-8">Uygulama hakkında</Text>

        <View className="bg-zinc-900 p-5 rounded-xl mb-5">
          <Text className="text-blue-500 text-xl font-bold mb-4">Uygulama Bilgileri</Text>
          <Text className="text-white text-sm mb-2">Versiyon: 1.0.0</Text>
          <Text className="text-white text-sm mb-2">Platform: React Native</Text>
          <Text className="text-white text-sm mb-2">Framework: Expo</Text>
        </View>

        <View className="bg-zinc-900 p-5 rounded-xl mb-5">
          <Text className="text-blue-500 text-xl font-bold mb-4">Açıklama</Text>
          <Text className="text-gray-300 text-sm leading-6">
            Bu uygulama Expo Router kullanarak oluşturulmuş demo bir projedir.
            Farklı sayfalar arasında geçiş yapabilir ve navigasyon sistemini test edebilirsiniz.
          </Text>
        </View>

        <View className="gap-4 mt-2 mb-8">
          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/')}
          >
            <Text className="text-white text-base font-semibold">Ana Sayfa Git</Text>
          </Pressable>

          <Pressable
            className="bg-blue-500 p-4 rounded-xl items-center"
            onPress={() => router.push('/profile')}
          >
            <Text className="text-white text-base font-semibold">Profile Git</Text>
          </Pressable>

          <Pressable
            className="bg-gray-600 p-4 rounded-xl items-center"
            onPress={() => router.back()}
          >
            <Text className="text-white text-base font-semibold">Geri Dön</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
