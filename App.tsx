import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-gray-900">MobileFirst SaaS</Text>
      <Text className="mt-2 text-sm text-gray-500">跨平台移动应用启动模板</Text>
      <StatusBar style="auto" />
    </View>
  );
}
