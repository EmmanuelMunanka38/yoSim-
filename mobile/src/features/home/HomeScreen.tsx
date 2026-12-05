import { useRouter } from 'expo-router';
import { ArrowRight, Plus, Signal, Sparkles } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { OfflineNotice, YoSimButton, YoSimCard, YoSimEmptyState, YoSimEsimCard, YoSimHeader } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

export default function HomeScreen() {
  const router = useRouter(); const p = usePalette();
  const profiles = useDemoStore(s => s.profiles);
  const active = profiles.filter(item => item.status === 'active').length;
  return <Screen surface>
    <YoSimHeader greeting="Welcome back" />
    <View className="mb-5 overflow-hidden rounded-2xl p-5" style={{ backgroundColor: p.primaryDark }}>
      <View className="mb-3 flex-row items-center gap-2"><Signal size={17} color="#B7E8EC" /><Text className="text-xs font-semibold uppercase tracking-widest text-cyan-100">Your mobile world</Text></View>
      <Text className="text-2xl font-bold leading-8 text-white">All your networks,{'\n'}one clear view.</Text>
      <Text className="mt-2 text-sm leading-5 text-cyan-100">Organize your eSIM profiles in one place. This is a local demo.</Text>
      <Pressable onPress={() => router.push('/add/network')} accessibilityRole="button" className="mt-5 min-h-12 flex-row items-center justify-center gap-2 rounded-xl bg-white px-4"><Plus size={18} color={p.primaryDark} /><Text className="font-bold" style={{ color: p.primaryDark }}>Add new eSIM</Text></Pressable>
    </View>
    <OfflineNotice />
    <View className="my-6 flex-row gap-3"><YoSimCard className="flex-1"><Text className="text-2xl font-bold" style={{ color: p.text }}>{profiles.length}</Text><Text className="mt-1 text-xs" style={{ color: p.secondary }}>Total profiles</Text></YoSimCard><YoSimCard className="flex-1"><Text className="text-2xl font-bold" style={{ color: p.primary }}>{active}</Text><Text className="mt-1 text-xs" style={{ color: p.secondary }}>Active profiles</Text></YoSimCard></View>
    <View className="mb-3 flex-row items-center justify-between"><Text className="text-lg font-bold" style={{ color: p.text }}>My eSIMs</Text><Pressable onPress={() => router.push('/(tabs)/esims')} accessibilityRole="button" className="min-h-11 flex-row items-center gap-1"><Text className="text-sm font-semibold" style={{ color: p.primary }}>View all</Text><ArrowRight size={16} color={p.primary} /></Pressable></View>
    {profiles.length === 0 ? <YoSimEmptyState title="No eSIMs yet" description="Add your first eSIM and start managing your mobile networks with yoSIM." action="Add your first eSIM" onAction={() => router.push('/add/network')} /> : profiles.slice(0, 3).map(profile => <YoSimEsimCard key={profile.id} profile={profile} onPress={() => router.push({ pathname: '/esim/[id]', params: { id: profile.id } })} />)}
    {profiles.length === 0 ? <YoSimButton title="Learn how eSIM works" variant="ghost" onPress={() => router.push('/onboarding')} /> : <Pressable onPress={() => router.push('/onboarding')} accessibilityRole="button" className="my-3 flex-row items-center gap-2"><Sparkles size={16} color={p.primary} /><Text className="text-sm font-medium" style={{ color: p.primary }}>New to eSIM? Learn the basics</Text></Pressable>}
  </Screen>;
}
