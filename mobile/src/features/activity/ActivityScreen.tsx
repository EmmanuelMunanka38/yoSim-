import { useState } from 'react';
import { Phone, MessageSquare, ReceiptText } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { YoSimCard, money } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

type Tab = 'Calls' | 'Messages' | 'Transactions';
export default function ActivityScreen() {
  const [tab, setTab] = useState<Tab>('Calls'); const p = usePalette();
  const activity = useDemoStore(s => s.activity); const transactions = useDemoStore(s => s.transactions);
  const records = activity.filter(item => item.type === (tab === 'Calls' ? 'call' : 'message'));
  return <Screen><Text className="text-2xl font-bold" style={{ color: p.text }}>Activity</Text><Text className="mt-1 text-sm" style={{ color: p.secondary }}>Sample records saved on this device</Text>
    <View className="my-6 flex-row rounded-xl p-1" style={{ backgroundColor: p.surface }}>{(['Calls', 'Messages', 'Transactions'] as Tab[]).map(item => <Pressable key={item} onPress={() => setTab(item)} accessibilityRole="tab" accessibilityState={{ selected: tab === item }} className="min-h-11 flex-1 items-center justify-center rounded-lg px-1" style={{ backgroundColor: tab === item ? p.primaryDark : 'transparent' }}><Text className="text-xs font-semibold" style={{ color: tab === item ? '#FFFFFF' : p.secondary }}>{item}</Text></Pressable>)}</View>
    {tab === 'Transactions' ? (transactions.length ? transactions.map(item => <YoSimCard key={item.id} className="mb-3"><View className="flex-row items-center gap-3"><ReceiptText size={21} color={p.primary} /><View className="flex-1"><Text className="font-semibold" style={{ color: p.text }}>{item.title}</Text><Text className="text-xs" style={{ color: p.secondary }}>{item.methodLabel} · {item.createdAt.slice(0, 10)}</Text></View><View className="items-end"><Text className="font-semibold" style={{ color: p.text }}>{money(item.amountTzs)}</Text><Text className="text-xs capitalize" style={{ color: item.status === 'failed' ? p.error : p.accent }}>{item.status}</Text></View></View></YoSimCard>) : <Text className="text-center" style={{ color: p.secondary }}>No demo transactions yet.</Text>) : (records.length ? records.map(item => <YoSimCard key={item.id} className="mb-3"><View className="flex-row items-center gap-3">{tab === 'Calls' ? <Phone size={21} color={p.primary} /> : <MessageSquare size={21} color={p.primary} />}<View className="flex-1"><Text className="font-semibold" style={{ color: p.text }}>{item.title}</Text><Text className="text-xs" style={{ color: p.secondary }}>{item.subtitle}</Text></View><Text className="text-xs" style={{ color: p.secondary }}>{item.createdAt.slice(0, 10)}</Text></View></YoSimCard>) : <Text className="text-center" style={{ color: p.secondary }}>No demo {tab.toLowerCase()} yet.</Text>)}
    <Text className="mt-4 text-center text-xs leading-5" style={{ color: p.secondary }}>No real calls or SMS are read, placed, or sent.</Text>
  </Screen>;
}
