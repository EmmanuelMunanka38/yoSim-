import { Tabs } from 'expo-router';
import { YoSimBottomTabs } from '../../src/components/ui';
export default function TabsLayout() {
  return <Tabs tabBar={() => <YoSimBottomTabs />} screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="index" /><Tabs.Screen name="esims" /><Tabs.Screen name="activity" /><Tabs.Screen name="profile" />
  </Tabs>;
}
