import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimButton, YoSimCard, YoSimConfirmationModal } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

export default function NotificationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter(); const p = usePalette();
  const notice = useDemoStore(s => s.notices.find(n => n.id === id));
  const markRead = useDemoStore(s => s.markRead); const remove = useDemoStore(s => s.deleteNotice);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => { if (notice && !notice.read) void markRead(notice.id); }, [notice?.id, markRead]);
  if (!notice) return <Screen><PageHeader title="Notification" /><Text style={{ color: p.secondary }}>This notification is no longer available.</Text></Screen>;
  return <Screen><PageHeader title="Notification" subtitle={notice.createdAt.slice(0, 10)} /><YoSimCard className="mb-6"><Text className="text-xl font-bold" style={{ color: p.text }}>{notice.title}</Text><Text className="mt-3 text-sm leading-6" style={{ color: p.secondary }}>{notice.body}</Text><Text className="mt-5 text-xs uppercase" style={{ color: p.primary }}>{notice.kind} · demo</Text></YoSimCard><YoSimButton title="Delete notification" variant="outline" onPress={() => setConfirm(true)} />
    <YoSimConfirmationModal visible={confirm} title="Delete notification?" message="This local demo notification will be removed." confirm="Delete" danger onConfirm={() => { void remove(notice.id); setConfirm(false); router.replace('/notifications'); }} onCancel={() => setConfirm(false)} />
  </Screen>;
}
