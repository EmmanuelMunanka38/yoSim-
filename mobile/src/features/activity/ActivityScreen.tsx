import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ChevronRight, MessageCircle, PhoneCall, PhoneIncoming, PhoneMissed, PhoneOutgoing, ReceiptText } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { money } from '../../components/ui';
import type { CallRecord, MessageThread } from '../../domain/types';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

type Tab = 'Calls' | 'Messages' | 'Transactions';
type CallFilter = 'All' | 'Incoming' | 'Outgoing' | 'Missed' | 'Ongoing';
const tabs: Tab[] = ['Calls', 'Messages', 'Transactions'];
const callFilters: CallFilter[] = ['All', 'Incoming', 'Outgoing', 'Missed', 'Ongoing'];
export const activityDate = (value: string) => new Date(value).toLocaleString('en-TZ', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function ActivityScreen() {
  const router = useRouter(); const p = usePalette();
  const [tab, setTab] = useState<Tab>('Calls');
  const [callFilter, setCallFilter] = useState<CallFilter>('All');
  const activity = useDemoStore(s => s.activity);
  const transactions = useDemoStore(s => s.transactions);
  const calls = activity.filter((item): item is CallRecord => item.type === 'call').filter(item => callFilter === 'All' || item.direction === callFilter.toLowerCase()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const messages = activity.filter((item): item is MessageThread => item.type === 'message').sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const sortedTransactions = [...transactions].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const callIcon = (direction: CallRecord['direction']) => {
    const Icon = direction === 'incoming' ? PhoneIncoming : direction === 'outgoing' ? PhoneOutgoing : direction === 'missed' ? PhoneMissed : PhoneCall;
    return <Icon size={21} color={p.text} strokeWidth={1.8} />;
  };
  return <Screen surface>
    <View className="mb-6"><Text className="text-3xl font-bold tracking-tight" style={{ color: p.text }}>Activity</Text><Text className="mt-1 text-sm" style={{ color: p.secondary }}>Calls, chats and purchases</Text></View>
    <View className="mb-6 flex-row rounded-xl p-1" style={{ backgroundColor: p.background }}>{tabs.map(item => <Pressable key={item} onPress={() => setTab(item)} accessibilityRole="tab" accessibilityState={{ selected: tab === item }} className="min-h-11 flex-1 items-center justify-center rounded-lg px-1" style={{ backgroundColor: tab === item ? p.surface : 'transparent', borderWidth: tab === item ? 1 : 0, borderColor: p.border }}><Text className="text-xs font-semibold" style={{ color: tab === item ? p.text : p.secondary }}>{item}</Text></Pressable>)}</View>
    {tab === 'Calls' && <>
      <View className="mb-4 flex-row flex-wrap gap-2">{callFilters.map(item => <Pressable key={item} onPress={() => setCallFilter(item)} accessibilityRole="button" accessibilityState={{ selected: callFilter === item }} className="min-h-10 justify-center rounded-full border px-3" style={{ backgroundColor: callFilter === item ? p.text : p.surface, borderColor: callFilter === item ? p.text : p.border }}><Text className="text-xs font-semibold" style={{ color: callFilter === item ? p.surface : p.secondary }}>{item}</Text></Pressable>)}</View>
      {calls.length ? calls.map(item => <Pressable key={item.id} onPress={() => router.push({ pathname: '/activity/calls/[id]', params: { id: item.id } })} accessibilityRole="button" accessibilityLabel={'Open call with ' + item.title} className="min-h-20 flex-row items-center gap-3 border-b py-3" style={{ borderColor: p.border }}>
        <View className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}>{callIcon(item.direction)}</View>
        <View className="flex-1"><Text className="text-base font-semibold" style={{ color: p.text }}>{item.title}</Text><Text className="mt-1 text-xs" style={{ color: p.secondary }}>{item.subtitle}</Text></View>
        <View className="items-end gap-1"><Text className="text-xs" style={{ color: p.secondary }}>{activityDate(item.createdAt)}</Text><ChevronRight size={16} color={p.secondary} /></View>
      </Pressable>) : <Text className="py-12 text-center text-sm" style={{ color: p.secondary }}>No {callFilter.toLowerCase()} demo calls.</Text>}
    </>}
    {tab === 'Messages' && (messages.length ? messages.map(item => <Pressable key={item.id} onPress={() => router.push({ pathname: '/activity/messages/[id]', params: { id: item.id } })} accessibilityRole="button" accessibilityLabel={'Open chat with ' + item.title} className="min-h-20 flex-row items-center gap-3 border-b py-3" style={{ borderColor: p.border }}>
      <View className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><MessageCircle size={21} color={p.text} strokeWidth={1.8} /></View>
      <View className="flex-1"><Text className="text-base font-semibold" style={{ color: p.text }}>{item.title}</Text><Text className="mt-1 text-xs" numberOfLines={1} style={{ color: p.secondary }}>{item.subtitle}</Text></View>
      <View className="items-end gap-2"><Text className="text-xs" style={{ color: p.secondary }}>{activityDate(item.createdAt)}</Text>{item.unread ? <View className="h-2 w-2 rounded-full" style={{ backgroundColor: p.text }} /> : <ChevronRight size={16} color={p.secondary} />}</View>
    </Pressable>) : <Text className="py-12 text-center text-sm" style={{ color: p.secondary }}>No demo conversations yet.</Text>)}
    {tab === 'Transactions' && (sortedTransactions.length ? sortedTransactions.map(item => <Pressable key={item.id} onPress={() => router.push({ pathname: '/activity/transactions/[id]', params: { id: item.id } })} accessibilityRole="button" accessibilityLabel={'Open transaction ' + item.title} className="min-h-20 flex-row items-center gap-3 border-b py-3" style={{ borderColor: p.border }}>
      <View className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><ReceiptText size={21} color={p.text} strokeWidth={1.8} /></View>
      <View className="flex-1"><Text className="text-base font-semibold" style={{ color: p.text }}>{item.title}</Text><Text className="mt-1 text-xs capitalize" style={{ color: p.secondary }}>{item.methodLabel} · {item.status}</Text></View>
      <View className="items-end gap-1"><Text className="text-sm font-semibold" style={{ color: p.text }}>{money(item.amountTzs)}</Text><Text className="text-xs" style={{ color: p.secondary }}>{activityDate(item.createdAt)}</Text></View>
    </Pressable>) : <Text className="py-12 text-center text-sm" style={{ color: p.secondary }}>No demo transactions yet.</Text>)}
    <Text className="mt-8 text-center text-xs leading-5" style={{ color: p.secondary }}>Demo activity stored on this device. No real calls, SMS or payments.</Text>
  </Screen>;
}
