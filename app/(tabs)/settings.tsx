import { Text, View, ScrollView, Pressable, Switch } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function SettingsScreen() {
  const [pushEnabled, setPushEnabled] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-5 pt-4 pb-3">
        <Text className="text-2xl font-bold text-gray-900">设置</Text>
      </View>
      <ScrollView>
        <View className="px-5">
          <View className="bg-white rounded-xl overflow-hidden mb-4">
            <View className="flex-row items-center justify-between px-5 py-4 border-b border-gray-100">
              <Text className="text-gray-700">推送通知</Text>
              <Switch value={pushEnabled} onValueChange={setPushEnabled} />
            </View>
            <View className="flex-row items-center justify-between px-5 py-4">
              <Text className="text-gray-700">深色模式</Text>
              <Switch value={darkMode} onValueChange={setDarkMode} />
            </View>
          </View>
          <Text className="text-center text-sm text-gray-400 mt-8">MobileFirst v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
