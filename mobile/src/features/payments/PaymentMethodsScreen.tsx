import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimButton, YoSimConfirmationModal, YoSimPaymentMethodCard } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';
import type { PaymentMethod } from '../../domain/types';

const choices: { kind: PaymentMethod['kind']; label: string }[] = [
  { kind: 'mpesa', label: 'M-Pesa' }, { kind: 'airtel-money', label: 'Airtel Money' }, { kind: 'mixx', label: 'Mixx by Yas' }, { kind: 'card', label: 'Saved bank card' },
];
export default function PaymentMethodsScreen() {
  const p = usePalette(); const methods = useDemoStore(s => s.payments);
  const add = useDemoStore(s => s.addPayment); const remove = useDemoStore(s => s.removePayment);
  const [adding, setAdding] = useState(false); const [removing, setRemoving] = useState<string | null>(null);
  const selected = methods.find(m => m.id === removing);
  return <Screen><PageHeader title="Payment methods" subtitle="Local demo methods only" />
    {methods.length ? methods.map(method => <YoSimPaymentMethodCard key={method.id} method={method} onRemove={() => setRemoving(method.id)} />) : <Text className="mb-5 text-center" style={{ color: p.secondary }}>No demo payment methods yet.</Text>}
    <View className="mt-3"><YoSimButton title="Add demo method" onPress={() => setAdding(true)} /></View>
    <Text className="mt-4 text-center text-xs leading-5" style={{ color: p.secondary }}>Never enter a real card number or wallet PIN. These labels do not connect to a payment provider.</Text>
    <Modal visible={adding} transparent animationType="fade" onRequestClose={() => setAdding(false)}><View className="flex-1 items-center justify-center bg-black/50 px-5"><View className="w-full rounded-2xl p-5" style={{ backgroundColor: p.surface }}><Text className="mb-4 text-lg font-bold" style={{ color: p.text }}>Choose a demo method</Text>{choices.map(choice => <Pressable key={choice.kind} onPress={() => { void add(choice.kind); setAdding(false); }} accessibilityRole="button" className="min-h-12 justify-center border-b" style={{ borderColor: p.border }}><Text style={{ color: p.text }}>{choice.label}</Text></Pressable>)}<YoSimButton title="Cancel" variant="ghost" onPress={() => setAdding(false)} /></View></View></Modal>
    <YoSimConfirmationModal visible={!!selected} title="Remove payment method?" message={'Remove ' + (selected?.label ?? 'this method') + ' from local demo data?'} confirm="Remove method" danger onConfirm={() => { if (selected) void remove(selected.id); setRemoving(null); }} onCancel={() => setRemoving(null)} />
  </Screen>;
}
