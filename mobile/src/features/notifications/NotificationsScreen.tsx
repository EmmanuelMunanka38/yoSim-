import { useRouter } from 'expo-router';
import { BellOff } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimNotificationItem } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

export default function NotificationsScreen() {
  const router = useRouter(); const p = usePalette();
  const notices = useDemoStore(s => s.notices); const markAll = useDemoStore(s => s.markAllRead);
  return <Screen><PageHeader title="Notifications" subtitle="Your demo updates" />
    {notices.some(n => !n.read) && <Pressable onPress={() => { void markAll(); }} accessibilityRole="button" className="mb-4 min-h-11 self-end justify-center px-2"><Text className="text-sm font-semibold" style={{ color: p.primary }}>Mark all as read</Text></Pressable>}
    {notices.length ? notices.map(notice => <YoSimNotificationItem key={notice.id} notice={notice} onPress={() => router.push({ pathname: '/notifications/[id]', params: { id: notice.id } })} />) : <View className="items-center py-20"><BellOff size={36} color={p.primary} /><Text className="mt-4 text-lg font-bold" style={{ color: p.text }}>All caught up</Text><Text className="mt-2 text-sm" style={{ color: p.secondary }}>No demo notifications right now.</Text></View>}
  </Screen>;
}
