import { Text, View, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

export default function ProfileScreen() {
  const menuItems = [
    { icon: 'person-outline' as const, label: '个人信息' },
    { icon: 'card-outline' as const, label: '我的订单' },
    { icon: 'heart-outline' as const, label: '我的收藏' },
    { icon: 'notifications-outline' as const, label: '消息通知' },
    { icon: 'shield-checkmark-outline' as const, label: '隐私设置' },
    { icon: 'help-circle-outline' as const, label: '帮助与反馈' },
  ]

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-blue-600 px-5 pt-8 pb-6">
        <View className="items-center">
          <View className="w-20 h-20 bg-white rounded-full items-center justify-center mb-3">
            <Ionicons name="person" size={40} color="#2563eb" />
          </View>
          <Text className="text-white text-xl font-bold">未登录</Text>
          <Text className="text-blue-200 text-sm mt-1">点击登录体验完整功能</Text>
        </View>
      </View>
      <ScrollView className="flex-1">
        <View className="px-5 py-4">
          <View className="bg-white rounded-xl overflow-hidden">
            {menuItems.map((item, i) => (
              <Pressable key={i} className="flex-row items-center px-5 py-4 border-b border-gray-100 active:bg-gray-50">
                <Ionicons name={item.icon} size={22} color="#64748b" />
                <Text className="ml-3 text-gray-700 flex-1">{item.label}</Text>
                <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
