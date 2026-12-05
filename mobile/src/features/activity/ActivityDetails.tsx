import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowUpRight, ChevronLeft, MessageCircle, PhoneCall, Send } from 'lucide-react-native';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimCard, money } from '../../components/ui';
import type { ChatMessage } from '../../domain/types';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';
import { activityDate } from './ActivityScreen';

function DetailLine({ label, value }: { label: string; value: string }) {
  const p = usePalette();
  return <View className="flex-row justify-between gap-4 border-b py-4" style={{ borderColor: p.border }}><Text className="text-sm" style={{ color: p.secondary }}>{label}</Text><Text className="flex-1 text-right text-sm font-medium" style={{ color: p.text }}>{value}</Text></View>;
}

function RecordPage({ title, children, note }: { title: string; children: ReactNode; note: string }) {
  const p = usePalette();
  return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} className="flex-1" style={{ backgroundColor: p.surface }}>
    <View className="px-5 pt-3"><PageHeader title={title} subtitle="Demo record" /></View>
    <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
      <View>{children}</View>
      <View className="mt-auto border-t pt-5" style={{ borderColor: p.border }}><Text className="text-center text-xs leading-5" style={{ color: p.secondary }}>{note}</Text></View>
    </ScrollView>
  </SafeAreaView>;
}

export function CallDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const p = usePalette();
  const call = useDemoStore(s => s.activity.find(item => item.id === id && item.type === 'call'));
  if (!call || call.type !== 'call') return <Screen><PageHeader title="Call not found" /><Text style={{ color: p.secondary }}>This demo call is no longer available.</Text></Screen>;
  const duration = call.direction === 'missed' ? 'Not connected' : call.direction === 'ongoing' ? 'Sample ongoing state' : `${Math.floor(call.durationSeconds / 60)} min ${String(call.durationSeconds % 60).padStart(2, '0')} sec`;
  return <RecordPage title="Call details" note="Fictional call history. yoSIM did not read your call log or place a call.">
    <View className="items-center pb-8 pt-4"><View className="h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><PhoneCall size={31} color={p.text} strokeWidth={1.6} /></View><Text className="mt-4 text-2xl font-bold" style={{ color: p.text }}>{call.title}</Text><Text className="mt-1 text-sm" style={{ color: p.secondary }}>{call.phoneNumber}</Text></View>
    <YoSimCard><DetailLine label="Type" value={call.direction[0].toUpperCase() + call.direction.slice(1) + ' · demo'} /><DetailLine label="When" value={activityDate(call.createdAt)} /><DetailLine label="Duration" value={duration} /><DetailLine label="SIM" value={call.simLabel} /></YoSimCard>
  </RecordPage>;
}

export function MessageDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter(); const p = usePalette();
  const thread = useDemoStore(s => s.activity.find(item => item.id === id && item.type === 'message'));
  const markRead = useDemoStore(s => s.markThreadRead); const sendMessage = useDemoStore(s => s.sendDemoMessage);
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList<ChatMessage>>(null);
  useEffect(() => { if (thread?.type === 'message' && thread.unread) void markRead(thread.id); }, [thread, markRead]);
  if (!thread || thread.type !== 'message') return <Screen><PageHeader title="Chat not found" /><Text style={{ color: p.secondary }}>This demo conversation is no longer available.</Text></Screen>;
  const send = () => { if (draft.trim()) { void sendMessage(thread.id, draft); setDraft(''); } };
  return <KeyboardAvoidingView className="flex-1" style={{ backgroundColor: p.surface }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} className="flex-1" style={{ backgroundColor: p.surface }}>
      <View className="min-h-16 flex-row items-center gap-3 border-b px-4 py-2" style={{ borderColor: p.border }}>
        <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)/activity')} accessibilityRole="button" accessibilityLabel="Back to activity" className="h-11 w-11 items-center justify-center"><ChevronLeft size={25} color={p.text} /></Pressable>
        <View className="h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><Text className="text-sm font-bold" style={{ color: p.text }}>{thread.title.charAt(0)}</Text></View>
        <View className="flex-1"><Text className="text-base font-bold" style={{ color: p.text }}>{thread.title}</Text><Text className="text-xs" style={{ color: p.secondary }}>{thread.phoneNumber}</Text></View>
        <View className="rounded-full px-2 py-1" style={{ backgroundColor: p.background }}><Text className="text-[10px] font-bold tracking-wide" style={{ color: p.secondary }}>DEMO</Text></View>
      </View>
      <View className="flex-row items-center gap-2 px-5 py-2" style={{ backgroundColor: p.background }}><MessageCircle size={14} color={p.secondary} /><Text className="flex-1 text-[11px]" style={{ color: p.secondary }}>Local conversation · no real SMS sent or received</Text></View>
      <FlatList
        ref={listRef}
        testID="message-list"
        data={thread.messages}
        keyExtractor={message => message.id}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: 16, paddingVertical: 18 }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
        renderItem={({ item: message }) => <View className={'mb-3 max-w-[82%] rounded-2xl px-4 py-3 ' + (message.sender === 'me' ? 'self-end' : 'self-start')} style={{ backgroundColor: message.sender === 'me' ? p.text : p.background }}><Text className="text-sm leading-5" style={{ color: message.sender === 'me' ? p.surface : p.text }}>{message.body}</Text><Text className="mt-2 text-[11px]" style={{ color: message.sender === 'me' ? p.border : p.secondary }}>{activityDate(message.createdAt)}</Text></View>}
      />
      <View testID="message-composer" className="flex-row items-end gap-2 border-t px-4 py-3" style={{ borderColor: p.border, backgroundColor: p.surface }}>
        <TextInput value={draft} onChangeText={setDraft} multiline maxLength={500} placeholder="Message (demo)" placeholderTextColor={p.secondary} accessibilityLabel="Demo message" textAlignVertical="center" className="min-h-12 max-h-32 flex-1 rounded-3xl border px-4 py-3 text-sm" style={{ color: p.text, borderColor: p.border, backgroundColor: p.background }} />
        <Pressable onPress={send} disabled={!draft.trim()} accessibilityRole="button" accessibilityLabel="Send demo message" className="h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: p.text, opacity: draft.trim() ? 1 : 0.4 }}><Send size={19} color={p.surface} /></Pressable>
      </View>
    </SafeAreaView>
  </KeyboardAvoidingView>;
}

export function TransactionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const p = usePalette();
  const transaction = useDemoStore(s => s.transactions.find(item => item.id === id));
  if (!transaction) return <Screen><PageHeader title="Transaction not found" /><Text style={{ color: p.secondary }}>This demo transaction is no longer available.</Text></Screen>;
  return <RecordPage title="Transaction details" note="Simulated purchase. No money was charged and no carrier balance changed.">
    <View className="items-center pb-8 pt-4"><View className="h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: p.background }}><ArrowUpRight size={32} color={p.text} strokeWidth={1.6} /></View><Text className="mt-4 text-3xl font-bold" style={{ color: p.text }}>{money(transaction.amountTzs)}</Text><Text className="mt-1 text-sm capitalize" style={{ color: p.secondary }}>{transaction.status} · demo only</Text></View>
    <YoSimCard><DetailLine label="Item" value={transaction.title} /><DetailLine label="Payment method" value={transaction.methodLabel} /><DetailLine label="Date" value={activityDate(transaction.createdAt)} /><DetailLine label="Reference" value={transaction.id} /></YoSimCard>
  </RecordPage>;
}
