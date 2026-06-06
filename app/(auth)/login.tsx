import { Text, View, TextInput, Pressable, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { router } from 'expo-router'

export default function LoginScreen() {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')

  return (
    <SafeAreaView className="flex-1 bg-white px-6">
      <View className="mt-16">
        <Text className="text-3xl font-bold text-gray-900 mb-2">欢迎回来</Text>
        <Text className="text-gray-500 mb-10">使用手机号验证码登录</Text>

        <View className="mb-4">
          <Text className="text-sm text-gray-600 mb-2">手机号</Text>
          <TextInput
            className="border border-gray-200 rounded-xl px-4 py-3 text-base"
            placeholder="请输入手机号"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <View className="mb-8">
          <Text className="text-sm text-gray-600 mb-2">验证码</Text>
          <View className="flex-row gap-3">
            <TextInput
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-base"
              placeholder="请输入验证码"
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
            />
            <TouchableOpacity className="bg-blue-600 px-4 rounded-xl justify-center">
              <Text className="text-white font-medium">获取验证码</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Pressable
          className="bg-blue-600 py-3 rounded-xl items-center active:bg-blue-700 mb-4"
          onPress={() => router.replace('/(tabs)')}
        >
          <Text className="text-white text-lg font-semibold">登录</Text>
        </Pressable>

        <View className="flex-row items-center my-6">
          <View className="flex-1 h-px bg-gray-200" />
          <Text className="mx-4 text-gray-400">或</Text>
          <View className="flex-1 h-px bg-gray-200" />
        </View>

        <TouchableOpacity className="bg-green-500 py-3 rounded-xl items-center mb-3">
          <Text className="text-white text-base font-medium">微信登录</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}
