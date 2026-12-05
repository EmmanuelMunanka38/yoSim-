import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Bell, CircleHelp, CreditCard, FileText, LogOut, Settings2, ShieldCheck, Smartphone, UserRound, Wallet } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { YoSimCard, YoSimConfirmationModal, YoSimProfileMenuItem } from '../../components/ui';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';

export default function ProfileScreen() {
  const router = useRouter(); const p = usePalette();
  const [signOut, setSignOut] = useState(false); const reset = useDemoStore(s => s.setScenario);
  const icon = (Component: LucideIcon) => <Component size={19} color={p.primary} />;
  return <Screen><Text className="text-2xl font-bold" style={{ color: p.text }}>Profile</Text>
    <YoSimCard className="mb-5 mt-5"><View className="flex-row items-center gap-3"><View className="h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: p.primaryDark }}><UserRound size={27} color="#FFFFFF" /></View><View><Text className="text-lg font-bold" style={{ color: p.text }}>Amina M.</Text><Text className="text-xs" style={{ color: p.secondary }}>Demo account · no sign-in</Text></View></View></YoSimCard>
    <YoSimCard>
      <YoSimProfileMenuItem label="Personal information" icon={icon(UserRound)} onPress={() => router.push('/profile/personal')} />
      <YoSimProfileMenuItem label="My devices" icon={icon(Smartphone)} onPress={() => router.push('/profile/devices')} />
      <YoSimProfileMenuItem label="Payment methods" icon={icon(CreditCard)} onPress={() => router.push('/profile/payments')} />
      <YoSimProfileMenuItem label="Transaction history" icon={icon(Wallet)} onPress={() => router.push('/profile/transactions')} />
      <YoSimProfileMenuItem label="Notifications" icon={icon(Bell)} onPress={() => router.push('/notifications')} />
      <YoSimProfileMenuItem label="Privacy & security" icon={icon(ShieldCheck)} onPress={() => router.push('/profile/privacy')} />
      <YoSimProfileMenuItem label="Settings" icon={icon(Settings2)} onPress={() => router.push('/settings')} />
      <YoSimProfileMenuItem label="Help & support" icon={icon(CircleHelp)} onPress={() => router.push('/profile/help')} />
      <YoSimProfileMenuItem label="About yoSIM" icon={icon(FileText)} onPress={() => router.push('/profile/about')} />
      <YoSimProfileMenuItem label="Sign out" icon={icon(LogOut)} detail="Reset this local demo" onPress={() => setSignOut(true)} />
    </YoSimCard>
    <YoSimConfirmationModal visible={signOut} title="Reset demo?" message="This prototype has no account session. Resetting removes local changes and switches to the empty eSIM scenario." confirm="Reset demo" danger onConfirm={() => { void reset('empty'); setSignOut(false); router.replace('/(tabs)'); }} onCancel={() => setSignOut(false)} />
  </Screen>;
}
