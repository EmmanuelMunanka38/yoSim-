import { useRouter } from 'expo-router';
import { Signal, Smartphone, ShieldCheck } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimButton, YoSimCard } from '../../components/ui';
import { usePalette } from '../../theme/usePalette';

export default function OnboardingScreen() {
  const router = useRouter(); const p = usePalette();
  const items = [
    { icon: Smartphone, title: 'A digital SIM', body: 'An eSIM is a mobile subscription built into a supported device. A carrier must provision it.' },
    { icon: Signal, title: 'One place to organize', body: 'yoSIM can help you view and label profiles. This prototype only stores local sample data.' },
    { icon: ShieldCheck, title: 'You stay in control', body: 'The demo never installs a real eSIM, makes a payment, or reads your messages.' },
  ];
  return <Screen><PageHeader title="How eSIM works" subtitle="A quick introduction" />
    <Text className="mb-5 text-2xl font-bold" style={{ color: p.text }}>More flexibility, less switching.</Text>
    {items.map(item => <YoSimCard key={item.title} className="mb-3"><View className="flex-row gap-3"><item.icon size={23} color={p.primary} /><View className="flex-1"><Text className="font-bold" style={{ color: p.text }}>{item.title}</Text><Text className="mt-1 text-sm leading-5" style={{ color: p.secondary }}>{item.body}</Text></View></View></YoSimCard>)}
    <View className="mt-5"><YoSimButton title="Explore demo networks" onPress={() => router.push('/add/network')} /></View>
  </Screen>;
}
