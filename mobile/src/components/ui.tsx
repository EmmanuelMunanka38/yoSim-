import type { PropsWithChildren, ReactNode } from 'react';
import { Image, Modal, Pressable, Text, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, usePathname, useRouter } from 'expo-router';
import { ArrowLeft, Bell, CreditCard, House, Layers3, List, Plus, Microchip, UserRound, ChevronRight, WifiOff } from 'lucide-react-native';
import type { EsimProfile, Network, Notice, PaymentMethod, Plan } from '../domain/types';
import { networkById } from '../data/mock';
import { usePalette } from '../theme/usePalette';
import { useDemoStore } from '../store/useDemoStore';

export const money = (amount: number) => 'TZS ' + amount.toLocaleString('en-US');
export const gb = (mb: number) => mb >= 1024 ? (mb / 1024).toFixed(mb % 1024 ? 1 : 0) + ' GB' : mb + ' MB';
export const phoneLabel = (number: string, masked: boolean) => masked ? number.replace(/7XX XXX/, '••• •••') : number;
const logos = {
  airtel: require('../../assets/logos/networks/airtel.png'),
  halotel: require('../../assets/logos/networks/halotel.png'),
  yas: require('../../assets/logos/networks/yas.png'),
  vodacom: require('../../assets/logos/networks/vodacom.png'),
};
const todayAtLaunch = new Date().toISOString().slice(0, 10);

export function YoSimNetworkLogo({ network, size = 44 }: { network: Network; size?: number }) {
  const source = network.id === 'ttcl' ? null : logos[network.id];
  return <View className="items-center justify-center overflow-hidden rounded-xl" style={{ width: size, height: size, backgroundColor: network.id === 'ttcl' ? network.color : '#FFFFFF' }}>
    {source ? <Image source={source} resizeMode="contain" style={{ width: size * 0.87, height: size * 0.87 }} accessibilityLabel={network.name + ' logo'} /> : <Text className="font-bold text-white" style={{ fontSize: size * 0.36 }}>TTCL</Text>}
  </View>;
}
export function YoSimButton({ title, onPress, variant = 'primary', disabled = false, icon }: { title: string; onPress: () => void; variant?: 'primary' | 'outline' | 'ghost' | 'danger'; disabled?: boolean; icon?: ReactNode }) {
  const p = usePalette();
  const bg = variant === 'primary' ? p.primaryDark : variant === 'danger' ? p.error : 'transparent';
  const fg = variant === 'primary' || variant === 'danger' ? '#FFFFFF' : p.primary;
  return <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={disabled} onPress={onPress} className="min-h-12 flex-row items-center justify-center gap-2 rounded-xl px-4" style={{ backgroundColor: bg, borderWidth: variant === 'outline' ? 1 : 0, borderColor: p.border, opacity: disabled ? 0.45 : 1 }}>
    {icon}{<Text className="text-center text-base font-semibold" style={{ color: fg }}>{title}</Text>}
  </Pressable>;
}
export function YoSimCard({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const p = usePalette();
  return <View className={'rounded-2xl border p-4 ' + className} style={{ backgroundColor: p.surface, borderColor: p.border }}>{children}</View>;
}
export function YoSimStatusBadge({ status }: { status: EsimProfile['status'] }) {
  const p = usePalette();
  const color = status === 'active' ? p.accent : status === 'failed' ? p.error : status === 'pending' ? '#D97706' : p.secondary;
  return <View className="self-start rounded-full px-2.5 py-1" style={{ backgroundColor: color + '20' }}><Text className="text-xs font-semibold capitalize" style={{ color }}>{status}</Text></View>;
}
export function YoSimDataProgress({ used, total }: { used: number; total: number }) {
  const p = usePalette();
  if (total === 0) return <Text className="text-xs" style={{ color: p.secondary }}>No data allowance in this demo plan</Text>;
  const progress = total > 0 ? Math.min(100, Math.max(0, used / total * 100)) : 0;
  return <View className="gap-2">
    <View className="flex-row justify-between"><Text className="text-xs" style={{ color: p.secondary }}>Data used</Text><Text className="text-xs font-medium" style={{ color: p.text }}>{gb(used)} / {gb(total)}</Text></View>
    <View className="h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: p.border }}><View className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: p.primary }} /></View>
  </View>;
}
export function YoSimEsimCard({ profile, onPress }: { profile: EsimProfile; onPress: () => void }) {
  const p = usePalette(); const network = networkById(profile.networkId);
  const masked = useDemoStore(s => s.preferences.maskNumbers);
  const expired = profile.expiresAt < todayAtLaunch;
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={'Open ' + profile.nickname + ' profile'} className="mb-3">
    <YoSimCard>
      <View className="flex-row items-center gap-3"><YoSimNetworkLogo network={network} size={48} />
        <View className="flex-1"><Text className="text-base font-bold" style={{ color: p.text }}>{profile.nickname}</Text><Text className="text-sm" style={{ color: p.secondary }}>{network.name} · {phoneLabel(profile.phoneNumber, masked)}</Text></View>
        <ChevronRight size={20} color={p.secondary} />
      </View>
      <View className="mt-3 flex-row items-center justify-between"><YoSimStatusBadge status={profile.status} /><Text className="text-xs" style={{ color: expired ? p.error : p.secondary }}>{expired ? 'Plan expired' : profile.type}</Text></View>
      <View className="mt-4"><YoSimDataProgress used={profile.dataUsedMb} total={profile.dataTotalMb} /></View>
    </YoSimCard>
  </Pressable>;
}
export function YoSimEmptyState({ title, description, action, onAction }: { title: string; description: string; action?: string; onAction?: () => void }) {
  const p = usePalette();
  return <View className="items-center px-6 py-12"><View className="mb-5 h-20 w-20 items-center justify-center rounded-full border" style={{ borderColor: p.border }}><Microchip size={36} strokeWidth={1.5} color={p.primary} /></View>
    <Text className="text-center text-xl font-bold" style={{ color: p.text }}>{title}</Text><Text className="mt-2 text-center text-sm leading-6" style={{ color: p.secondary }}>{description}</Text>
    {action && onAction ? <View className="mt-6 w-full"><YoSimButton title={action} onPress={onAction} icon={<Plus size={18} color="#FFFFFF" />} /></View> : null}
  </View>;
}
export function YoSimNetworkSelector({ network, selected, onPress }: { network: Network; selected: boolean; onPress: () => void }) {
  const p = usePalette();
  return <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ checked: selected }} className="mb-3 min-h-16 flex-row items-center gap-3 rounded-xl border p-3" style={{ backgroundColor: p.surface, borderColor: selected ? p.primary : p.border }}>
    <YoSimNetworkLogo network={network} size={42} /><Text className="flex-1 text-base font-semibold" style={{ color: p.text }}>{network.name}</Text><View className="h-5 w-5 rounded-full border-2" style={{ borderColor: selected ? p.primary : p.border, backgroundColor: selected ? p.primary : 'transparent' }} /></Pressable>;
}
export function YoSimPlanCard({ plan, selected, onPress }: { plan: Plan; selected: boolean; onPress: () => void }) {
  const p = usePalette();
  return <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ checked: selected }} className="mb-3 rounded-xl border p-4" style={{ backgroundColor: p.surface, borderColor: selected ? p.primary : p.border }}>
    <View className="flex-row justify-between"><Text className="text-base font-bold" style={{ color: p.text }}>{plan.name}</Text><Text className="font-bold" style={{ color: p.primary }}>{money(plan.priceTzs)}</Text></View>
    <Text className="mt-1 text-sm" style={{ color: p.secondary }}>{plan.allowance} · {plan.validity}</Text><Text className="mt-2 text-xs font-semibold" style={{ color: p.primary }}>DEMO OFFER · {plan.category}</Text>
  </Pressable>;
}
export function YoSimPaymentMethodCard({ method, selected, onPress, onRemove }: { method: PaymentMethod; selected?: boolean; onPress?: () => void; onRemove?: () => void }) {
  const p = usePalette();
  return <Pressable onPress={onPress} accessibilityRole="button" className="mb-3 min-h-16 flex-row items-center gap-3 rounded-xl border p-3" style={{ backgroundColor: p.surface, borderColor: selected ? p.primary : p.border }}>
    <CreditCard size={22} color={p.primary} /><View className="flex-1"><Text className="font-semibold" style={{ color: p.text }}>{method.label}</Text><Text className="text-xs" style={{ color: p.secondary }}>{method.detail}</Text></View>
    {onRemove ? <Pressable onPress={onRemove} accessibilityRole="button" accessibilityLabel={'Remove ' + method.label} hitSlop={12}><Text style={{ color: p.error }}>Remove</Text></Pressable> : <View className="h-5 w-5 rounded-full border-2" style={{ borderColor: selected ? p.primary : p.border, backgroundColor: selected ? p.primary : 'transparent' }} />}
  </Pressable>;
}
export function YoSimNotificationItem({ notice, onPress }: { notice: Notice; onPress: () => void }) {
  const p = usePalette();
  return <Pressable onPress={onPress} accessibilityRole="button" className="mb-2 flex-row items-center gap-3 rounded-xl p-4" style={{ backgroundColor: p.surface }}>
    <View className="h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: p.primary + '20' }}><Bell size={18} color={p.primary} /></View>
    <View className="flex-1"><Text className="font-semibold" style={{ color: p.text }}>{notice.title}</Text><Text className="mt-1 text-xs" numberOfLines={2} style={{ color: p.secondary }}>{notice.body}</Text></View>
    {!notice.read && <View className="h-2 w-2 rounded-full" style={{ backgroundColor: p.primary }} />}
  </Pressable>;
}
export function YoSimProfileMenuItem({ label, icon, onPress, detail }: { label: string; icon: ReactNode; onPress: () => void; detail?: string }) {
  const p = usePalette();
  return <Pressable onPress={onPress} accessibilityRole="button" className="min-h-14 flex-row items-center gap-3 border-b py-3" style={{ borderColor: p.border }}>
    {icon}<View className="flex-1"><Text className="text-base" style={{ color: p.text }}>{label}</Text>{detail ? <Text className="text-xs" style={{ color: p.secondary }}>{detail}</Text> : null}</View><ChevronRight size={18} color={p.secondary} />
  </Pressable>;
}
export function YoSimConfirmationModal({ visible, title, message, confirm, danger, onConfirm, onCancel }: { visible: boolean; title: string; message: string; confirm: string; danger?: boolean; onConfirm: () => void; onCancel: () => void }) {
  const p = usePalette();
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}><View className="flex-1 items-center justify-center bg-black/50 px-6"><View className="w-full rounded-2xl p-5" style={{ backgroundColor: p.surface }}>
    <Text className="text-lg font-bold" style={{ color: p.text }}>{title}</Text><Text className="mb-5 mt-2 text-sm leading-5" style={{ color: p.secondary }}>{message}</Text>
    <View className="gap-2"><YoSimButton title={confirm} variant={danger ? 'danger' : 'primary'} onPress={onConfirm} /><YoSimButton title="Cancel" variant="ghost" onPress={onCancel} /></View>
  </View></View></Modal>;
}
export function YoSimLoadingState({ label = 'Loading your demo…' }: { label?: string }) {
  const p = usePalette();
  return <View className="flex-1 items-center justify-center gap-3" style={{ backgroundColor: p.background }}><ActivityIndicator color={p.primary} /><Text style={{ color: p.secondary }}>{label}</Text></View>;
}
export function YoSimHeader({ greeting = 'Good morning' }: { greeting?: string }) {
  const p = usePalette(); const unread = useDemoStore(s => s.notices.filter(n => !n.read).length);
  return <View className="mb-6 flex-row items-center justify-between"><View><Text className="text-2xl font-extrabold tracking-tight" style={{ color: p.primaryDark }}>yoSIM</Text><Text className="mt-1 text-sm" style={{ color: p.secondary }}>{greeting}, Amina</Text></View>
    <View className="flex-row items-center gap-2"><Link href="/notifications" asChild><Pressable accessibilityRole="button" accessibilityLabel={'Notifications, ' + unread + ' unread'} className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.surface }}><Bell size={21} color={p.text} />{unread > 0 && <View className="absolute right-1 top-1 min-w-4 items-center rounded-full px-1" style={{ backgroundColor: p.text }}><Text className="text-[10px] font-bold" style={{ color: p.surface }}>{unread}</Text></View>}</Pressable></Link>
      <Link href="/(tabs)/profile" asChild><Pressable accessibilityRole="button" accessibilityLabel="Open profile" className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.primaryDark }}><UserRound size={20} color="#FFFFFF" /></Pressable></Link>
    </View></View>;
}
export function YoSimBottomTabs() {
  const p = usePalette(); const path = usePathname();
  const items = [
    { href: '/(tabs)' as const, label: 'Home', icon: House, active: path === '/' },
    { href: '/(tabs)/esims' as const, label: 'eSIMs', icon: Layers3, active: path.startsWith('/esims') },
    { href: '/(tabs)/activity' as const, label: 'Activity', icon: List, active: path.startsWith('/activity') },
    { href: '/(tabs)/profile' as const, label: 'Profile', icon: UserRound, active: path.startsWith('/profile') },
  ];
  return <SafeAreaView edges={['bottom']} style={{ backgroundColor: p.surface }}><View className="flex-row border-t px-2 pb-2 pt-2" style={{ borderColor: p.border }}>{items.map(item => <Link key={item.label} href={item.href} asChild><Pressable accessibilityRole="tab" accessibilityState={{ selected: item.active }} className="min-h-12 flex-1 items-center justify-center gap-1"><item.icon size={21} color={item.active ? p.primary : p.secondary} strokeWidth={item.active ? 2.4 : 1.8} /><Text className="text-[11px] font-semibold" style={{ color: item.active ? p.primary : p.secondary }}>{item.label}</Text></Pressable></Link>)}</View></SafeAreaView>;
}
export function OfflineNotice() {
  const p = usePalette();
  return <View className="flex-row items-center gap-2 rounded-xl px-3 py-2" style={{ backgroundColor: p.primary + '14' }}><WifiOff size={16} color={p.primary} /><Text className="flex-1 text-xs" style={{ color: p.primary }}>Demo mode · works without internet · no carrier action</Text></View>;
}
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const p = usePalette();
  const router = useRouter();
  return <View className="mb-6 flex-row items-center gap-3"><Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')} accessibilityRole="button" accessibilityLabel="Go back" className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: p.surface }}><ArrowLeft size={21} color={p.text} /></Pressable>
    <View className="flex-1"><Text className="text-xl font-bold" style={{ color: p.text }}>{title}</Text>{subtitle ? <Text className="text-xs" style={{ color: p.secondary }}>{subtitle}</Text> : null}</View></View>;
}
