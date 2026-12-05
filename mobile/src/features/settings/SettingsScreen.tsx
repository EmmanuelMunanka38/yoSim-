import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Modal, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimButton, YoSimCard } from '../../components/ui';
import { scenarioLabels } from '../../data/mock';
import { strings } from '../../i18n/strings';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';
import type { Appearance, Scenario } from '../../domain/types';

export default function SettingsScreen() {
  const router = useRouter(); const p = usePalette();
  const prefs = useDemoStore(s => s.preferences); const update = useDemoStore(s => s.updatePreferences);
  const scenario = useDemoStore(s => s.scenario); const setScenario = useDemoStore(s => s.setScenario);
  const [scenariosOpen, setScenariosOpen] = useState(false);
  const t = strings[prefs.language];
  const toggle = (label: string, value: boolean, onValueChange: (value: boolean) => void, detail?: string) => <View className="min-h-16 flex-row items-center gap-3 border-b py-3" style={{ borderColor: p.border }}><View className="flex-1"><Text className="text-sm font-medium" style={{ color: p.text }}>{label}</Text>{detail ? <Text className="mt-1 text-xs" style={{ color: p.secondary }}>{detail}</Text> : null}</View><Switch accessibilityLabel={label} value={value} onValueChange={onValueChange} trackColor={{ true: p.primary, false: p.border }} thumbColor="#FFFFFF" /></View>;
  return <Screen><PageHeader title={t.settings} subtitle="Local preferences" />
    <Text className="mb-2 text-sm font-bold" style={{ color: p.text }}>{t.appearance}</Text><YoSimCard className="mb-5"><View className="flex-row gap-2">{(['light', 'dark', 'system'] as Appearance[]).map(mode => <Pressable key={mode} onPress={() => { void update({ appearance: mode }); }} accessibilityRole="radio" accessibilityState={{ checked: prefs.appearance === mode }} className="min-h-11 flex-1 items-center justify-center rounded-lg px-2" style={{ backgroundColor: prefs.appearance === mode ? p.primaryDark : p.background }}><Text className="text-xs font-semibold capitalize" style={{ color: prefs.appearance === mode ? '#FFFFFF' : p.secondary }}>{mode}</Text></Pressable>)}</View></YoSimCard>
    <Text className="mb-2 text-sm font-bold" style={{ color: p.text }}>Preferences</Text><YoSimCard className="mb-5">
      {toggle(t.notifications, prefs.notifications, value => { void update({ notifications: value }); }, 'Demo notification preference')}
      {toggle(t.mask, prefs.maskNumbers, value => { void update({ maskNumbers: value }); }, 'Hide the middle digits in profile views')}
      <View className="py-3"><Text className="mb-2 text-sm font-medium" style={{ color: p.text }}>{t.language}</Text><View className="flex-row gap-2">{([{ id: 'en', label: 'English' }, { id: 'sw', label: 'Kiswahili' }] as const).map(item => <Pressable key={item.id} onPress={() => { void update({ language: item.id }); }} className="min-h-11 flex-1 items-center justify-center rounded-lg border" style={{ backgroundColor: prefs.language === item.id ? p.primaryDark : p.surface, borderColor: p.border }}><Text className="text-sm" style={{ color: prefs.language === item.id ? '#FFFFFF' : p.text }}>{item.label}</Text></Pressable>)}</View></View>
    </YoSimCard>
    <Text className="mb-2 text-sm font-bold" style={{ color: p.text }}>{t.privacy}</Text><YoSimCard className="mb-5">{toggle(t.analytics, prefs.analytics, value => { void update({ analytics: value }); }, 'Demo setting only; no analytics SDK is installed')}<Pressable onPress={() => router.push('/profile/privacy')} accessibilityRole="button" className="min-h-12 flex-row items-center justify-between"><Text className="text-sm" style={{ color: p.text }}>Privacy details</Text><ChevronRight size={18} color={p.secondary} /></Pressable></YoSimCard>
    <YoSimCard><Pressable onPress={() => router.push('/profile/about')} accessibilityRole="button" className="min-h-12 flex-row items-center justify-between"><Text className="text-sm" style={{ color: p.text }}>{t.appInfo}</Text><ChevronRight size={18} color={p.secondary} /></Pressable></YoSimCard>
    {__DEV__ && <View className="mt-7"><Text className="mb-2 text-sm font-bold" style={{ color: p.text }}>Developer tools</Text><YoSimButton title={'Scenario: ' + scenarioLabels[scenario]} variant="outline" onPress={() => setScenariosOpen(true)} /><Text className="mt-2 text-xs" style={{ color: p.secondary }}>Changing scenario resets all local demo data.</Text></View>}
    <Modal visible={scenariosOpen} transparent animationType="slide" onRequestClose={() => setScenariosOpen(false)}><View className="flex-1 justify-end bg-black/50"><View className="max-h-[75%] rounded-t-3xl p-5" style={{ backgroundColor: p.surface }}><Text className="mb-4 text-lg font-bold" style={{ color: p.text }}>Choose a demo scenario</Text><ScrollView>{(Object.keys(scenarioLabels) as Scenario[]).map(item => <Pressable key={item} onPress={() => { void setScenario(item); setScenariosOpen(false); }} accessibilityRole="button" className="min-h-12 justify-center border-b" style={{ borderColor: p.border }}><Text style={{ color: item === scenario ? p.primary : p.text }}>{scenarioLabels[item]}</Text></Pressable>)}</ScrollView><YoSimButton title="Close" variant="ghost" onPress={() => setScenariosOpen(false)} /></View></View></Modal>
  </Screen>;
}
