import { Text, View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
  const features = [
    { icon: '📱', title: '跨平台', desc: '一套代码，iOS + Android + Web' },
    { icon: '🎨', title: 'NativeWind', desc: 'Tailwind CSS 样式，开发更高效' },
    { icon: '🔐', title: '认证系统', desc: '手机号 / 微信 / 邮箱登录' },
    { icon: '💾', title: 'Prisma ORM', desc: '类型安全的数据库操作' },
    { icon: '📖', title: 'Swagger API', desc: '后端 API 文档自动生成' },
    { icon: '🇨🇳', title: '国内优化', desc: 'ICP 备案 / 微信登录 / 阿里云' },
  ]

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        <View className="px-5 pt-6 pb-4">
          <Text className="text-2xl font-bold text-gray-900 mb-1">欢迎使用 MobileFirst</Text>
          <Text className="text-gray-500 mb-6">面向中国开发者的 React Native 启动模板</Text>
        </View>
        <View className="px-5">
          <View className="flex-row flex-wrap justify-between">
            {features.map((f, i) => (
              <View key={i} className="w-[48%] bg-white rounded-xl p-4 mb-3 shadow-sm">
                <Text className="text-2xl mb-2">{f.icon}</Text>
                <Text className="font-semibold text-gray-800 mb-1">{f.title}</Text>
                <Text className="text-sm text-gray-500">{f.desc}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
