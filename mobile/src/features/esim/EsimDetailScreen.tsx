import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Pencil, Phone, MessageSquare, Smartphone, Trash2 } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimButton, YoSimCard, YoSimConfirmationModal, YoSimDataProgress, YoSimNetworkLogo, YoSimStatusBadge, phoneLabel } from '../../components/ui';
import { networkById, planById } from '../../data/mock';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

export default function EsimDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter(); const p = usePalette();
  const profile = useDemoStore(s => s.profiles.find(item => item.id === id));
  const masked = useDemoStore(s => s.preferences.maskNumbers);
  const update = useDemoStore(s => s.updateProfile); const remove = useDemoStore(s => s.removeProfile);
  const preferred = useDemoStore(s => s.setPreferred); const setDraft = useDemoStore(s => s.setDraft);
  const [renameOpen, setRenameOpen] = useState(false); const [name, setName] = useState(profile?.nickname ?? '');
  const [removeOpen, setRemoveOpen] = useState(false); const [planOpen, setPlanOpen] = useState(false);
  if (!profile) return <Screen><PageHeader title="eSIM not found" /><Text style={{ color: p.secondary }}>This demo profile may have been removed.</Text><YoSimButton title="Back to eSIMs" onPress={() => router.replace('/(tabs)/esims')} /></Screen>;
  const network = networkById(profile.networkId); const plan = planById(profile.planId);
  const detail = (label: string, value: string) => <View className="min-h-11 flex-row items-center justify-between border-b py-3" style={{ borderColor: p.border }}><Text className="text-sm" style={{ color: p.secondary }}>{label}</Text><Text className="max-w-[55%] text-right text-sm font-semibold" style={{ color: p.text }}>{value}</Text></View>;
  const pref = (label: string, field: 'preferredCalls' | 'preferredSms' | 'preferredData', Icon: LucideIcon) => <Pressable onPress={() => { void preferred(profile.id, field); }} accessibilityRole="button" className="min-h-14 flex-row items-center gap-3 border-b" style={{ borderColor: p.border }}><Icon size={18} color={p.primary} /><Text className="flex-1 text-sm" style={{ color: p.text }}>{label}</Text>{profile[field] ? <Check size={19} color={p.accent} /> : <Text className="text-xs" style={{ color: p.primary }}>Set</Text>}</Pressable>;
  return <Screen><PageHeader title="eSIM details" subtitle="Demo profile" />
    <YoSimCard className="mb-4"><View className="flex-row items-center gap-3"><YoSimNetworkLogo network={network} size={58} /><View className="flex-1"><Text className="text-xl font-bold" style={{ color: p.text }}>{profile.nickname}</Text><Text className="text-sm" style={{ color: p.secondary }}>{network.name} · {profile.type}</Text></View></View><View className="mt-4"><YoSimStatusBadge status={profile.status} /></View></YoSimCard>
    <Text className="mb-2 mt-2 text-base font-bold" style={{ color: p.text }}>Profile information</Text>
    <YoSimCard className="mb-4">{detail('Phone number', phoneLabel(profile.phoneNumber, masked))}{detail('SIM type', profile.type)}{detail('Installation', profile.installed ? 'Installed · demo' : 'Not installed')}{detail('Activation', profile.status)}{detail('Expires', profile.expiresAt)}</YoSimCard>
    <Text className="mb-2 text-base font-bold" style={{ color: p.text }}>Current plan</Text>
    <YoSimCard className="mb-4"><View className="flex-row justify-between"><Text className="font-bold" style={{ color: p.text }}>{plan?.name ?? 'No plan'}</Text><Pressable onPress={() => setPlanOpen(true)} accessibilityRole="button" className="min-h-11 justify-center px-2"><Text className="font-semibold" style={{ color: p.primary }}>View plan</Text></Pressable></View><Text className="mb-4 mt-1 text-xs" style={{ color: p.secondary }}>Demo offer · {plan?.allowance ?? '—'}</Text><YoSimDataProgress used={profile.dataUsedMb} total={profile.dataTotalMb} /></YoSimCard>
    <Text className="mb-2 text-base font-bold" style={{ color: p.text }}>Preferred for</Text>
    <YoSimCard className="mb-4">{pref('Calls', 'preferredCalls', Phone)}{pref('SMS', 'preferredSms', MessageSquare)}{pref('Mobile data', 'preferredData', Smartphone)}</YoSimCard>
    <View className="gap-2"><YoSimButton title="Buy data · demo" onPress={() => { setDraft({ networkId: profile.networkId, existingProfileId: profile.id, planId: undefined, paymentId: undefined, result: undefined }); router.push('/add/packages'); }} /><YoSimButton title="Rename eSIM" variant="outline" icon={<Pencil size={17} color={p.primary} />} onPress={() => { setName(profile.nickname); setRenameOpen(true); }} /><YoSimButton title={profile.status === 'active' ? 'Deactivate · demo' : 'Activate · demo'} variant="outline" onPress={() => { void update(profile.id, { status: profile.status === 'active' ? 'inactive' : 'active', installed: true }); }} /><YoSimButton title="Remove from yoSIM" variant="ghost" icon={<Trash2 size={17} color={p.primary} />} onPress={() => setRemoveOpen(true)} /></View>
    <Text className="mt-4 text-center text-xs" style={{ color: p.secondary }}>These controls change local demo data only. They do not change carrier service.</Text>
    <Modal visible={renameOpen} transparent animationType="fade" onRequestClose={() => setRenameOpen(false)}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1"><View className="flex-1 items-center justify-center bg-black/50 px-5"><View className="w-full rounded-2xl p-5" style={{ backgroundColor: p.surface }}><Text className="mb-3 text-lg font-bold" style={{ color: p.text }}>Rename eSIM</Text><TextInput value={name} onChangeText={setName} maxLength={40} autoFocus className="mb-4 min-h-12 rounded-xl border px-3" style={{ borderColor: p.border, color: p.text }} accessibilityLabel="eSIM nickname" /><YoSimButton title="Save name" disabled={!name.trim()} onPress={() => { void update(profile.id, { nickname: name.trim() }); setRenameOpen(false); }} /><YoSimButton title="Cancel" variant="ghost" onPress={() => setRenameOpen(false)} /></View></View></KeyboardAvoidingView></Modal>
    <YoSimConfirmationModal visible={removeOpen} title="Remove demo eSIM?" message="This removes the local profile from yoSIM. No real carrier subscription is affected." confirm="Remove profile" danger onConfirm={() => { void remove(profile.id); setRemoveOpen(false); router.replace('/(tabs)/esims'); }} onCancel={() => setRemoveOpen(false)} />
    <YoSimConfirmationModal visible={planOpen} title={plan?.name ?? 'No plan'} message={plan ? plan.allowance + ' · ' + plan.validity + '. This is a fictional demo offer.' : 'This demo profile has no plan.'} confirm="Close" onConfirm={() => setPlanOpen(false)} onCancel={() => setPlanOpen(false)} />
  </Screen>;
}
