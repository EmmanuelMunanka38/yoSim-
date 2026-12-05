import { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { Plus, Search } from 'lucide-react-native';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { YoSimButton, YoSimEmptyState, YoSimEsimCard } from '../../components/ui';
import { networkById } from '../../data/mock';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';
import type { EsimStatus } from '../../domain/types';

type Filter = 'all' | EsimStatus;
export default function EsimListScreen() {
  const router = useRouter(); const p = usePalette();
  const profiles = useDemoStore(s => s.profiles);
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState<Filter>('all');
  const visible = useMemo(() => profiles.filter(item => (filter === 'all' || item.status === filter) && (item.nickname.toLowerCase().includes(query.toLowerCase()) || networkById(item.networkId).name.toLowerCase().includes(query.toLowerCase()))), [profiles, query, filter]);
  const filters: Filter[] = ['all', 'active', 'inactive', 'pending', 'failed'];
  return <Screen><View className="mb-3 flex-row items-center justify-between"><View><Text className="text-2xl font-bold" style={{ color: p.text }}>My eSIMs</Text><Text className="mt-1 text-sm" style={{ color: p.secondary }}>Manage your demo profiles</Text></View><Pressable onPress={() => router.push('/add/network')} accessibilityRole="button" accessibilityLabel="Add another eSIM" className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.primaryDark }}><Plus size={21} color="#FFFFFF" /></Pressable></View>
    <View className="mb-4 mt-3 min-h-12 flex-row items-center gap-2 rounded-xl border px-3" style={{ backgroundColor: p.surface, borderColor: p.border }}><Search size={19} color={p.secondary} /><TextInput value={query} onChangeText={setQuery} placeholder="Search network or nickname" placeholderTextColor={p.secondary} className="flex-1 text-sm" style={{ color: p.text }} accessibilityLabel="Search eSIM profiles" /></View>
    <View className="mb-5 flex-row flex-wrap gap-2">{filters.map(item => <Pressable key={item} onPress={() => setFilter(item)} accessibilityRole="button" accessibilityState={{ selected: filter === item }} className="min-h-11 justify-center rounded-full px-3" style={{ backgroundColor: filter === item ? p.primaryDark : p.surface, borderWidth: filter === item ? 0 : 1, borderColor: p.border }}><Text className="text-xs font-semibold capitalize" style={{ color: filter === item ? '#FFFFFF' : p.secondary }}>{item}</Text></Pressable>)}</View>
    <Text className="mb-3 text-xs font-medium" style={{ color: p.secondary }}>{visible.length} profile{visible.length === 1 ? '' : 's'}</Text>
    {visible.length === 0 ? <YoSimEmptyState title={profiles.length ? 'No matching eSIMs' : 'No eSIMs yet'} description={profiles.length ? 'Try another search or filter.' : 'Add your first eSIM and start managing your mobile networks with yoSIM.'} action={profiles.length ? undefined : 'Add your first eSIM'} onAction={() => router.push('/add/network')} /> : visible.map(profile => <YoSimEsimCard key={profile.id} profile={profile} onPress={() => router.push({ pathname: '/esim/[id]', params: { id: profile.id } })} />)}
    <View className="mt-3"><YoSimButton title="Add another eSIM" variant="outline" onPress={() => router.push('/add/network')} /></View>
  </Screen>;
}
