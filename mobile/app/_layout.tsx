import '../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';
import { useDemoStore } from '../src/store/useDemoStore';
import { usePalette } from '../src/theme/usePalette';
import { YoSimLoadingState, YoSimButton } from '../src/components/ui';

export default function RootLayout() {
  const initialize = useDemoStore(s => s.initialize);
  const ready = useDemoStore(s => s.ready);
  const error = useDemoStore(s => s.error);
  const clearError = useDemoStore(s => s.clearError);
  const palette = usePalette();
  useEffect(() => { void initialize(); }, [initialize]);
  if (!ready) {
    if (error) return <View className="flex-1 items-center justify-center gap-4 px-6" style={{ backgroundColor: palette.background }}><Text className="text-center" style={{ color: palette.error }}>{error}</Text><YoSimButton title="Retry" onPress={() => { void initialize(); }} /></View>;
    return <YoSimLoadingState />;
  }
  return <><StatusBar style={palette.dark ? 'light' : 'dark'} /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.background } }}>
    <Stack.Screen name="(tabs)" /><Stack.Screen name="add" /><Stack.Screen name="esim" /><Stack.Screen name="notifications" /><Stack.Screen name="profile" />
  </Stack>{error ? <View className="absolute left-4 right-4 top-16 z-50 flex-row items-center gap-3 rounded-xl p-3" style={{ backgroundColor: palette.error }}><Text className="flex-1 text-sm text-white">{error}</Text><Pressable onPress={clearError} accessibilityRole="button" accessibilityLabel="Dismiss error" className="min-h-11 justify-center"><Text className="font-semibold text-white">Dismiss</Text></Pressable></View> : null}</>;
}
