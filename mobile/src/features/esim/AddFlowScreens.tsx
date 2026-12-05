import { useEffect, useRef, useState } from 'react';
import { Redirect, useRouter } from 'expo-router';
import { CircleCheck, LoaderCircle, ShieldCheck, XCircle } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader, YoSimButton, YoSimCard, YoSimNetworkLogo, YoSimNetworkSelector, YoSimPaymentMethodCard, YoSimPlanCard, money } from '../../components/ui';
import { networkById, networks, planById, plans } from '../../data/mock';
import { useDemoStore } from '../../store/useDemoStore';
import { usePalette } from '../../theme/usePalette';
import type { Plan } from '../../domain/types';

function Steps({ current }: { current: number }) {
  const p = usePalette();
  return <View className="mb-6 flex-row gap-1.5">{[1, 2, 3, 4, 5].map(step => <View key={step} className="h-1 flex-1 rounded-full" style={{ backgroundColor: step <= current ? p.primary : p.border }} />)}</View>;
}
function Intro({ step, title, subtitle }: { step: number; title: string; subtitle: string }) {
  const p = usePalette();
  return <><PageHeader title="Add an eSIM" subtitle={'Step ' + step + ' of 5 · demo'} /><Steps current={step} /><Text className="text-2xl font-bold" style={{ color: p.text }}>{title}</Text><Text className="mb-5 mt-1 text-sm leading-5" style={{ color: p.secondary }}>{subtitle}</Text></>;
}
export function NetworkScreen() {
  const router = useRouter(); const p = usePalette();
  const draft = useDemoStore(s => s.draft); const setDraft = useDemoStore(s => s.setDraft);
  return <Screen><Intro step={1} title="Choose a network" subtitle="Pick a network for a fictional local eSIM." />
    {networks.filter(n => n.id !== 'vodacom').map(network => <YoSimNetworkSelector key={network.id} network={network} selected={draft.networkId === network.id && !draft.existingProfileId} onPress={() => setDraft({ networkId: network.id, existingProfileId: undefined, planId: undefined, paymentId: undefined, result: undefined })} />)}
    <Text className="my-3 text-xs" style={{ color: p.secondary }}>Network selection is for the prototype. No carrier account or eSIM is created.</Text>
    <YoSimButton title="Continue to packages" disabled={!draft.networkId} onPress={() => router.push('/add/packages')} />
  </Screen>;
}
export function PackagesScreen() {
  const router = useRouter(); const p = usePalette();
  const draft = useDemoStore(s => s.draft); const setDraft = useDemoStore(s => s.setDraft);
  const [category, setCategory] = useState<'All' | Plan['category']>('All');
  if (!draft.networkId) return <Redirect href="/add/network" />;
  const network = networkById(draft.networkId);
  const available = plans.filter(plan => plan.networkId === draft.networkId && (category === 'All' || plan.category === category));
  return <Screen><Intro step={2} title="Select a package" subtitle={'Explore demo offers from ' + network.name + '.'} />
    <View className="mb-5 flex-row flex-wrap gap-2">{(['All', 'Data', 'Voice', 'SMS'] as const).map(item => <Pressable key={item} onPress={() => setCategory(item)} className="min-h-11 justify-center rounded-full px-4" style={{ backgroundColor: category === item ? p.primaryDark : p.surface }}><Text className="text-xs font-semibold" style={{ color: category === item ? '#FFFFFF' : p.secondary }}>{item}</Text></Pressable>)}</View>
    {available.length ? available.map(plan => <YoSimPlanCard key={plan.id} plan={plan} selected={draft.planId === plan.id} onPress={() => setDraft({ planId: plan.id })} />) : <YoSimCard><Text style={{ color: p.secondary }}>No demo offers in this category.</Text></YoSimCard>}
    <View className="mt-5"><YoSimButton title="Continue to review" disabled={!draft.planId} onPress={() => router.push('/add/checkout')} /></View>
  </Screen>;
}
export function CheckoutScreen() {
  const router = useRouter(); const p = usePalette();
  const draft = useDemoStore(s => s.draft); const setDraft = useDemoStore(s => s.setDraft);
  const methods = useDemoStore(s => s.payments);
  if (!draft.networkId || !draft.planId) return <Redirect href="/add/network" />;
  const network = networkById(draft.networkId); const plan = planById(draft.planId);
  if (!plan) return <Redirect href="/add/packages" />;
  return <Screen><Intro step={3} title="Review your order" subtitle="No money will be collected. This is a simulated checkout." />
    <YoSimCard className="mb-5"><View className="flex-row items-center gap-3"><YoSimNetworkLogo network={network} /><View className="flex-1"><Text className="font-bold" style={{ color: p.text }}>{network.name}</Text><Text className="text-xs" style={{ color: p.secondary }}>{draft.existingProfileId ? 'Demo data top-up' : 'New demo eSIM'}</Text></View></View><View className="mt-4 flex-row justify-between border-t pt-4" style={{ borderColor: p.border }}><Text style={{ color: p.secondary }}>{plan.name} · {plan.allowance}</Text><Text className="font-bold" style={{ color: p.text }}>{money(plan.priceTzs)}</Text></View></YoSimCard>
    <View className="mb-3 flex-row items-center justify-between"><Text className="text-base font-bold" style={{ color: p.text }}>Payment method</Text><Pressable onPress={() => router.push('/profile/payments')} accessibilityRole="button" className="min-h-11 justify-center px-2"><Text className="text-sm font-semibold" style={{ color: p.primary }}>Manage</Text></Pressable></View>
    {methods.length ? methods.map(method => <YoSimPaymentMethodCard key={method.id} method={method} selected={draft.paymentId === method.id} onPress={() => setDraft({ paymentId: method.id })} />) : <YoSimCard><Text style={{ color: p.secondary }}>Add a demo method to continue.</Text></YoSimCard>}
    <View className="mb-5 mt-2 flex-row gap-2"><ShieldCheck size={18} color={p.primary} /><Text className="flex-1 text-xs leading-5" style={{ color: p.secondary }}>Demo only. No real card details, payment, carrier plan, or eSIM installation.</Text></View>
    <YoSimButton title="Confirm demo order" disabled={!draft.paymentId} onPress={() => { setDraft({ result: 'success' }); router.push('/add/install'); }} />
    {__DEV__ && <YoSimButton title="Simulate payment failure" variant="ghost" disabled={!draft.paymentId} onPress={() => { setDraft({ result: 'failed' }); router.push('/add/install'); }} />}
  </Screen>;
}
export function InstallScreen() {
  const router = useRouter(); const p = usePalette();
  const draft = useDemoStore(s => s.draft); const complete = useDemoStore(s => s.completeCheckout);
  const scenario = useDemoStore(s => s.scenario); const started = useRef(false);
  useEffect(() => {
    if (started.current || !draft.planId || !draft.paymentId) return;
    started.current = true;
    const timer = setTimeout(() => {
      void complete(draft.result === 'failed' || scenario === 'payment-failed' ? 'failed' : 'success').then(() => router.replace('/add/success'));
    }, 1400);
    return () => clearTimeout(timer);
  }, [draft.planId, draft.paymentId, draft.result, complete, router, scenario]);
  if (!draft.planId || !draft.paymentId) return <Redirect href="/add/network" />;
  return <Screen><Intro step={4} title="Preparing your demo" subtitle="Saving a local sample profile and transaction." /><View className="min-h-72 items-center justify-center"><LoaderCircle size={48} color={p.primary} /><Text className="mt-5 text-center text-base font-semibold" style={{ color: p.text }}>Almost ready…</Text><Text className="mt-2 text-center text-sm" style={{ color: p.secondary }}>No eSIM is being installed on your phone.</Text></View></Screen>;
}
export function SuccessScreen() {
  const router = useRouter(); const p = usePalette(); const draft = useDemoStore(s => s.draft);
  const clear = useDemoStore(s => s.clearDraft);
  if (!draft.result) return <Redirect href="/(tabs)" />;
  const success = draft.result === 'success';
  return <View className="flex-1 justify-center px-6" style={{ backgroundColor: success ? p.primaryDark : p.background }}>
    <View className="items-center"><View className="h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: success ? '#FFFFFF24' : p.error + '20' }}>{success ? <CircleCheck size={44} color="#FFFFFF" /> : <XCircle size={44} color={p.error} />}</View>
      <Text className="mt-6 text-center text-2xl font-bold" style={{ color: success ? '#FFFFFF' : p.text }}>{success ? (draft.existingProfileId ? 'Demo plan updated' : 'Demo eSIM added') : 'Demo payment failed'}</Text>
      <Text className="mt-3 text-center text-sm leading-6" style={{ color: success ? '#D5F2F3' : p.secondary }}>{success ? 'Your changes are saved on this device. No real eSIM was installed or payment made.' : 'No real charge was made. Try another demo method.'}</Text>
    </View>
    <View className="mt-10 gap-3">{success
      ? <Pressable onPress={() => { const target = draft.createdProfileId; clear(); if (target) router.replace({ pathname: '/esim/[id]', params: { id: target } }); else router.replace('/(tabs)/esims'); }} accessibilityRole="button" className="min-h-12 items-center justify-center rounded-xl bg-white"><Text className="font-bold" style={{ color: p.primaryDark }}>View eSIM profile</Text></Pressable>
      : <YoSimButton title="Try again" onPress={() => router.replace('/add/checkout')} />}
      <Pressable onPress={() => { clear(); router.replace('/(tabs)'); }} accessibilityRole="button" className="min-h-12 items-center justify-center rounded-xl" style={{ borderWidth: 1, borderColor: success ? '#FFFFFF80' : p.border }}><Text className="font-semibold" style={{ color: success ? '#FFFFFF' : p.primary }}>Back to home</Text></Pressable>
    </View>
  </View>;
}
