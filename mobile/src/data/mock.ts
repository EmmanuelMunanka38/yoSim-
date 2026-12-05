import type { ActivityRecord, DemoData, EsimProfile, Network, NetworkId, Notice, PaymentMethod, Plan, Preferences, Scenario, Transaction } from '../domain/types';

export const networks: Network[] = [
  { id: 'airtel', name: 'Airtel', short: 'A', color: '#E21D2B' },
  { id: 'halotel', name: 'Halotel', short: 'H', color: '#F97316' },
  { id: 'yas', name: 'Yas', short: 'Y', color: '#123E82' },
  { id: 'ttcl', name: 'TTCL', short: 'T', color: '#111111' },
  { id: 'vodacom', name: 'Vodacom', short: 'V', color: '#E60000' },
];
export const networkById = (id: NetworkId): Network => networks.find(n => n.id === id) ?? networks[0];

export const plans: Plan[] = [
  { id: 'airtel-data', networkId: 'airtel', name: 'Daily Connect', category: 'Data', allowance: '2 GB', validity: '7 days', priceTzs: 5000, dataMb: 2048 },
  { id: 'airtel-voice', networkId: 'airtel', name: 'Talk More', category: 'Voice', allowance: '120 minutes', validity: '30 days', priceTzs: 8000, dataMb: 0 },
  { id: 'halotel-data', networkId: 'halotel', name: 'Everyday Data', category: 'Data', allowance: '5 GB', validity: '30 days', priceTzs: 12000, dataMb: 5120 },
  { id: 'halotel-sms', networkId: 'halotel', name: 'Message Pack', category: 'SMS', allowance: '100 SMS', validity: '30 days', priceTzs: 3000, dataMb: 0 },
  { id: 'yas-data', networkId: 'yas', name: 'Smart Bundle', category: 'Data', allowance: '8 GB', validity: '30 days', priceTzs: 18000, dataMb: 8192 },
  { id: 'yas-sms', networkId: 'yas', name: 'Stay in Touch', category: 'SMS', allowance: '200 SMS', validity: '30 days', priceTzs: 4500, dataMb: 0 },
  { id: 'ttcl-data', networkId: 'ttcl', name: 'Local Connect', category: 'Data', allowance: '3 GB', validity: '14 days', priceTzs: 7000, dataMb: 3072 },
  { id: 'ttcl-voice', networkId: 'ttcl', name: 'Voice Plus', category: 'Voice', allowance: '200 minutes', validity: '30 days', priceTzs: 9000, dataMb: 0 },
  { id: 'vodacom-data', networkId: 'vodacom', name: 'Demo Data', category: 'Data', allowance: '4 GB', validity: '30 days', priceTzs: 10000, dataMb: 4096 },
];
export const planById = (id: string): Plan | undefined => plans.find(p => p.id === id);
export const defaultPreferences: Preferences = { appearance: 'system', notifications: true, maskNumbers: true, language: 'en', analytics: false };

const baseProfiles: EsimProfile[] = [
  { id: 'demo-airtel', networkId: 'airtel', nickname: 'Personal', phoneNumber: '+255 7XX XXX 241', type: 'eSIM', status: 'active', installed: true, planId: 'airtel-data', dataTotalMb: 2048, dataUsedMb: 840, expiresAt: '2027-01-15', preferredCalls: true, preferredSms: true, preferredData: false },
  { id: 'demo-yas', networkId: 'yas', nickname: 'Work', phoneNumber: '+255 7XX XXX 852', type: 'eSIM', status: 'active', installed: true, planId: 'yas-data', dataTotalMb: 8192, dataUsedMb: 3072, expiresAt: '2027-01-28', preferredCalls: false, preferredSms: false, preferredData: true },
  { id: 'demo-halotel', networkId: 'halotel', nickname: 'Travel', phoneNumber: '+255 7XX XXX 073', type: 'eSIM', status: 'inactive', installed: true, planId: 'halotel-data', dataTotalMb: 5120, dataUsedMb: 0, expiresAt: '2027-02-05', preferredCalls: false, preferredSms: false, preferredData: false },
];
const baseNotices: Notice[] = [
  { id: 'notice-1', title: 'Plan renewed', body: 'Your Personal demo data plan is ready to explore.', createdAt: '2026-12-05T09:15:00Z', read: false, kind: 'plan' },
  { id: 'notice-2', title: 'Welcome to yoSIM', body: 'Your demo workspace is ready. No real SIM has been installed.', createdAt: '2026-12-04T12:00:00Z', read: false, kind: 'system' },
  { id: 'notice-3', title: 'Security tip', body: 'Keep your device lock enabled to protect your information.', createdAt: '2026-12-03T08:30:00Z', read: true, kind: 'security' },
];
const basePayments: PaymentMethod[] = [
  { id: 'pay-mpesa', kind: 'mpesa', label: 'M-Pesa', detail: 'Demo wallet ••• 123' },
  { id: 'pay-airtel', kind: 'airtel-money', label: 'Airtel Money', detail: 'Demo wallet ••• 456' },
  { id: 'pay-mixx', kind: 'mixx', label: 'Mixx by Yas', detail: 'Demo wallet ••• 789' },
];
const baseTransactions: Transaction[] = [
  { id: 'tx-1', title: 'Daily Connect · demo', amountTzs: 5000, status: 'success', createdAt: '2026-12-04T11:00:00Z', methodLabel: 'M-Pesa' },
  { id: 'tx-2', title: 'Smart Bundle · demo', amountTzs: 18000, status: 'success', createdAt: '2026-12-02T10:00:00Z', methodLabel: 'Mixx by Yas' },
  { id: 'tx-3', title: 'Message Pack · demo', amountTzs: 3000, status: 'pending', createdAt: '2026-12-01T14:25:00Z', methodLabel: 'Airtel Money' },
];
const baseActivity: ActivityRecord[] = [
  { id: 'activity-call-1', type: 'call', title: 'Amina Joseph', subtitle: 'Ongoing · demo call', createdAt: '2026-12-05T10:42:00Z', direction: 'ongoing', phoneNumber: '+255 7XX XXX 114', durationSeconds: 0, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-2', type: 'call', title: 'Baraka M.', subtitle: 'Outgoing · 4 min 12 sec', createdAt: '2026-12-05T09:18:00Z', direction: 'outgoing', phoneNumber: '+255 7XX XXX 286', durationSeconds: 252, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-3', type: 'call', title: 'Neema K.', subtitle: 'Missed call', createdAt: '2026-12-04T19:36:00Z', direction: 'missed', phoneNumber: '+255 7XX XXX 593', durationSeconds: 0, simLabel: 'Work · Yas' },
  { id: 'activity-call-4', type: 'call', title: 'Juma Ally', subtitle: 'Incoming · 2 min 08 sec', createdAt: '2026-12-04T12:05:00Z', direction: 'incoming', phoneNumber: '+255 7XX XXX 742', durationSeconds: 128, simLabel: 'Work · Yas' },
  { id: 'activity-call-5', type: 'call', title: 'Sara M.', subtitle: 'Missed call', createdAt: '2026-12-03T16:02:00Z', direction: 'missed', phoneNumber: '+255 7XX XXX 308', durationSeconds: 0, simLabel: 'Personal · Airtel' },
  { id: 'activity-message-1', type: 'message', title: 'Amina Joseph', subtitle: 'Are we still meeting at 3?', createdAt: '2026-12-05T09:45:00Z', phoneNumber: '+255 7XX XXX 114', unread: true, messages: [
    { id: 'msg-1-1', sender: 'them', body: 'Good morning! Are we still meeting at 3?', createdAt: '2026-12-05T09:45:00Z' },
  ] },
  { id: 'activity-message-2', type: 'message', title: 'Baraka M.', subtitle: 'I will send the details later.', createdAt: '2026-12-04T17:22:00Z', phoneNumber: '+255 7XX XXX 286', unread: false, messages: [
    { id: 'msg-2-1', sender: 'them', body: 'Did you get the address?', createdAt: '2026-12-04T17:10:00Z' },
    { id: 'msg-2-2', sender: 'me', body: 'Yes, thank you. See you tomorrow.', createdAt: '2026-12-04T17:16:00Z' },
    { id: 'msg-2-3', sender: 'them', body: 'I will send the details later.', createdAt: '2026-12-04T17:22:00Z' },
  ] },
  { id: 'activity-message-3', type: 'message', title: 'Neema K.', subtitle: 'Thanks for checking in!', createdAt: '2026-12-03T13:08:00Z', phoneNumber: '+255 7XX XXX 593', unread: false, messages: [
    { id: 'msg-3-1', sender: 'me', body: 'Hope your trip went well.', createdAt: '2026-12-03T12:58:00Z' },
    { id: 'msg-3-2', sender: 'them', body: 'Thanks for checking in!', createdAt: '2026-12-03T13:08:00Z' },
  ] },
];
export const seededActivity = (): ActivityRecord[] => clone(baseActivity);
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;
export function createScenario(scenario: Scenario): DemoData {
  const data: DemoData = { profiles: clone(baseProfiles), notices: clone(baseNotices), payments: clone(basePayments), transactions: clone(baseTransactions), activity: clone(baseActivity), preferences: clone(defaultPreferences), scenario };
  if (scenario === 'empty') data.profiles = [];
  if (scenario === 'one') data.profiles = data.profiles.slice(0, 1);
  if (scenario === 'inactive') data.profiles = data.profiles.map(p => ({ ...p, status: 'inactive' }));
  if (scenario === 'pending') data.profiles[0] = { ...data.profiles[0], status: 'pending', installed: false };
  if (scenario === 'failed') data.profiles[0] = { ...data.profiles[0], status: 'failed', installed: false };
  if (scenario === 'expired') data.profiles[0] = { ...data.profiles[0], expiresAt: '2025-01-01' };
  if (scenario === 'no-data') data.profiles[0] = { ...data.profiles[0], dataUsedMb: data.profiles[0].dataTotalMb };
  if (scenario === 'payment-failed') data.transactions.unshift({ id: 'tx-failed', title: 'Demo checkout', amountTzs: 5000, status: 'failed', createdAt: '2026-12-05T10:00:00Z', methodLabel: 'M-Pesa' });
  if (scenario === 'no-notifications') data.notices = [];
  return data;
}
export const scenarioLabels: Record<Scenario, string> = {
  empty: 'No eSIMs', one: 'One active', multiple: 'Multiple eSIMs', inactive: 'All inactive', pending: 'Pending install',
  failed: 'Failed install', expired: 'Expired plan', 'no-data': 'No data left', 'payment-failed': 'Payment failed', 'no-notifications': 'No notifications',
};
