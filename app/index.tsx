import { Text, View, Pressable, Image } from 'react-native'
import { Link } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-4xl font-bold text-blue-600 mb-2">MobileFirst</Text>
        <Text className="text-lg text-gray-500 mb-8 text-center">
          面向中国开发者的跨平台移动应用启动模板
        </Text>
        <View className="w-full space-y-3">
          <Link href="/(tabs)" asChild>
            <Pressable className="bg-blue-600 py-3 rounded-xl items-center active:bg-blue-700">
              <Text className="text-white text-lg font-semibold">开始使用</Text>
            </Pressable>
          </Link>
          <Link href="/(auth)/login" asChild>
            <Pressable className="bg-white border border-gray-200 py-3 rounded-xl items-center active:bg-gray-50">
              <Text className="text-gray-700 text-lg font-semibold">登录 / 注册</Text>
            </Pressable>
          </Link>
        </View>
        <Text className="text-sm text-gray-400 mt-8">
          Powered by React Native + Expo + TypeScript + NativeWind
        </Text>
      </View>
    </SafeAreaView>
  )
}
