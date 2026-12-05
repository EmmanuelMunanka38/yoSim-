import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { ArrowUpRight, MessageCircle, PhoneCall, Send } from 'lucide-react-native';
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimCard, money } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';
import { activityDate } from './ActivityScreen';

function DetailLine({ label, value }: { label: string; value: string }) {
  const p = usePalette();
  return <View className="flex-row justify-between gap-4 border-b py-4" style={{ borderColor: p.border }}><Text className="text-sm" style={{ color: p.secondary }}>{label}</Text><Text className="flex-1 text-right text-sm font-medium" style={{ color: p.text }}>{value}</Text></View>;
}

export function CallDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const p = usePalette();
  const call = useDemoStore(s => s.activity.find(item => item.id === id && item.type === 'call'));
  if (!call || call.type !== 'call') return <Screen><PageHeader title="Call not found" /><Text style={{ color: p.secondary }}>This demo call is no longer available.</Text></Screen>;
  const duration = call.direction === 'missed' ? 'Not connected' : call.direction === 'ongoing' ? 'Sample ongoing state' : `${Math.floor(call.durationSeconds / 60)} min ${String(call.durationSeconds % 60).padStart(2, '0')} sec`;
  return <Screen surface><PageHeader title="Call details" subtitle="Demo record" />
    <View className="items-center pb-8 pt-4"><View className="h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><PhoneCall size={31} color={p.text} strokeWidth={1.6} /></View><Text className="mt-4 text-2xl font-bold" style={{ color: p.text }}>{call.title}</Text><Text className="mt-1 text-sm" style={{ color: p.secondary }}>{call.phoneNumber}</Text></View>
    <YoSimCard><DetailLine label="Type" value={call.direction[0].toUpperCase() + call.direction.slice(1) + ' · demo'} /><DetailLine label="When" value={activityDate(call.createdAt)} /><DetailLine label="Duration" value={duration} /><DetailLine label="SIM" value={call.simLabel} /></YoSimCard>
    <Text className="mt-6 text-center text-xs leading-5" style={{ color: p.secondary }}>Fictional call history. yoSIM did not read your call log or place a call.</Text>
  </Screen>;
}

export function MessageDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const p = usePalette();
  const thread = useDemoStore(s => s.activity.find(item => item.id === id && item.type === 'message'));
  const markRead = useDemoStore(s => s.markThreadRead); const sendMessage = useDemoStore(s => s.sendDemoMessage);
  const [draft, setDraft] = useState('');
  useEffect(() => { if (thread?.type === 'message' && thread.unread) void markRead(thread.id); }, [thread, markRead]);
  if (!thread || thread.type !== 'message') return <Screen><PageHeader title="Chat not found" /><Text style={{ color: p.secondary }}>This demo conversation is no longer available.</Text></Screen>;
  const send = () => { if (draft.trim()) { void sendMessage(thread.id, draft); setDraft(''); } };
  return <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}><Screen surface><PageHeader title={thread.title} subtitle={thread.phoneNumber + ' · demo chat'} />
    <View className="mb-6 flex-row items-center gap-2 rounded-lg px-3 py-2" style={{ backgroundColor: p.background }}><MessageCircle size={16} color={p.secondary} /><Text className="flex-1 text-xs" style={{ color: p.secondary }}>Local samples only. No SMS is sent or received.</Text></View>
    {thread.messages.map(message => <View key={message.id} className={'mb-3 max-w-[82%] rounded-2xl px-4 py-3 ' + (message.sender === 'me' ? 'self-end' : 'self-start')} style={{ backgroundColor: message.sender === 'me' ? p.text : p.background }}><Text className="text-sm leading-5" style={{ color: message.sender === 'me' ? p.surface : p.text }}>{message.body}</Text><Text className="mt-2 text-[11px]" style={{ color: message.sender === 'me' ? p.border : p.secondary }}>{activityDate(message.createdAt)}</Text></View>)}
    <View className="mt-6 flex-row items-end gap-2 border-t pt-4" style={{ borderColor: p.border }}><TextInput value={draft} onChangeText={setDraft} multiline maxLength={500} placeholder="Write a demo message" placeholderTextColor={p.secondary} accessibilityLabel="Demo message" className="min-h-12 max-h-32 flex-1 rounded-xl border px-4 py-3 text-sm" style={{ color: p.text, borderColor: p.border, backgroundColor: p.background }} /><Pressable onPress={send} disabled={!draft.trim()} accessibilityRole="button" accessibilityLabel="Send demo message" className="h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: p.text, opacity: draft.trim() ? 1 : 0.4 }}><Send size={19} color={p.surface} /></Pressable></View>
  </Screen></KeyboardAvoidingView>;
}

export function TransactionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const p = usePalette();
  const transaction = useDemoStore(s => s.transactions.find(item => item.id === id));
  if (!transaction) return <Screen><PageHeader title="Transaction not found" /><Text style={{ color: p.secondary }}>This demo transaction is no longer available.</Text></Screen>;
  return <Screen surface><PageHeader title="Transaction details" subtitle="Demo record" />
    <View className="items-center pb-8 pt-4"><View className="h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><ArrowUpRight size={32} color={p.text} strokeWidth={1.6} /></View><Text className="mt-4 text-3xl font-bold" style={{ color: p.text }}>{money(transaction.amountTzs)}</Text><Text className="mt-1 text-sm capitalize" style={{ color: p.secondary }}>{transaction.status} · demo only</Text></View>
    <YoSimCard><DetailLine label="Item" value={transaction.title} /><DetailLine label="Payment method" value={transaction.methodLabel} /><DetailLine label="Date" value={activityDate(transaction.createdAt)} /><DetailLine label="Reference" value={transaction.id} /></YoSimCard>
    <Text className="mt-6 text-center text-xs leading-5" style={{ color: p.secondary }}>Simulated purchase. No money was charged and no carrier balance changed.</Text>
  </Screen>;
}
