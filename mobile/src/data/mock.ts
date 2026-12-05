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
  { id: 'tx-10', title: 'Weekend Data · demo', amountTzs: 7500, status: 'success', createdAt: '2026-12-05T11:20:00Z', methodLabel: 'M-Pesa' },
  { id: 'tx-9', title: 'Voice Plus · demo', amountTzs: 9000, status: 'success', createdAt: '2026-12-05T07:40:00Z', methodLabel: 'Airtel Money' },
  { id: 'tx-1', title: 'Daily Connect · demo', amountTzs: 5000, status: 'success', createdAt: '2026-12-04T11:00:00Z', methodLabel: 'M-Pesa' },
  { id: 'tx-8', title: 'Stay in Touch · demo', amountTzs: 4500, status: 'success', createdAt: '2026-12-03T15:08:00Z', methodLabel: 'Mixx by Yas' },
  { id: 'tx-2', title: 'Smart Bundle · demo', amountTzs: 18000, status: 'success', createdAt: '2026-12-02T10:00:00Z', methodLabel: 'Mixx by Yas' },
  { id: 'tx-3', title: 'Message Pack · demo', amountTzs: 3000, status: 'pending', createdAt: '2026-12-01T14:25:00Z', methodLabel: 'Airtel Money' },
  { id: 'tx-7', title: 'Everyday Data · demo', amountTzs: 12000, status: 'success', createdAt: '2026-11-29T09:30:00Z', methodLabel: 'M-Pesa' },
  { id: 'tx-6', title: 'Local Connect · demo', amountTzs: 7000, status: 'failed', createdAt: '2026-11-27T18:17:00Z', methodLabel: 'Saved bank card' },
  { id: 'tx-5', title: 'Talk More · demo', amountTzs: 8000, status: 'success', createdAt: '2026-11-25T13:50:00Z', methodLabel: 'M-Pesa' },
  { id: 'tx-4', title: 'Demo Data · sample', amountTzs: 10000, status: 'success', createdAt: '2026-11-22T08:40:00Z', methodLabel: 'Mixx by Yas' },
];
export const seededTransactions = (): Transaction[] => clone(baseTransactions);
const baseActivity: ActivityRecord[] = [
  { id: 'activity-call-1', type: 'call', title: 'Amina Joseph', subtitle: 'Ongoing · demo call', createdAt: '2026-12-05T10:42:00Z', direction: 'ongoing', phoneNumber: '+255 7XX XXX 114', durationSeconds: 0, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-2', type: 'call', title: 'Baraka M.', subtitle: 'Outgoing · 4 min 12 sec', createdAt: '2026-12-05T09:18:00Z', direction: 'outgoing', phoneNumber: '+255 7XX XXX 286', durationSeconds: 252, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-3', type: 'call', title: 'Neema K.', subtitle: 'Missed call', createdAt: '2026-12-04T19:36:00Z', direction: 'missed', phoneNumber: '+255 7XX XXX 593', durationSeconds: 0, simLabel: 'Work · Yas' },
  { id: 'activity-call-4', type: 'call', title: 'Juma Ally', subtitle: 'Incoming · 2 min 08 sec', createdAt: '2026-12-04T12:05:00Z', direction: 'incoming', phoneNumber: '+255 7XX XXX 742', durationSeconds: 128, simLabel: 'Work · Yas' },
  { id: 'activity-call-5', type: 'call', title: 'Sara M.', subtitle: 'Missed call', createdAt: '2026-12-03T16:02:00Z', direction: 'missed', phoneNumber: '+255 7XX XXX 308', durationSeconds: 0, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-6', type: 'call', title: 'David P.', subtitle: 'Outgoing · 7 min 31 sec', createdAt: '2026-12-03T10:14:00Z', direction: 'outgoing', phoneNumber: '+255 7XX XXX 635', durationSeconds: 451, simLabel: 'Work · Yas' },
  { id: 'activity-call-7', type: 'call', title: 'Rehema N.', subtitle: 'Incoming · 1 min 44 sec', createdAt: '2026-12-02T20:08:00Z', direction: 'incoming', phoneNumber: '+255 7XX XXX 906', durationSeconds: 104, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-8', type: 'call', title: 'Musa A.', subtitle: 'Outgoing · 3 min 06 sec', createdAt: '2026-12-02T15:42:00Z', direction: 'outgoing', phoneNumber: '+255 7XX XXX 472', durationSeconds: 186, simLabel: 'Work · Yas' },
  { id: 'activity-call-9', type: 'call', title: 'Fatma Salim', subtitle: 'Missed call', createdAt: '2026-12-01T09:16:00Z', direction: 'missed', phoneNumber: '+255 7XX XXX 821', durationSeconds: 0, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-10', type: 'call', title: 'Kassim R.', subtitle: 'Incoming · 5 min 19 sec', createdAt: '2026-11-29T11:26:00Z', direction: 'incoming', phoneNumber: '+255 7XX XXX 157', durationSeconds: 319, simLabel: 'Work · Yas' },
  { id: 'activity-call-11', type: 'call', title: 'Upendo T.', subtitle: 'Outgoing · 46 sec', createdAt: '2026-11-28T17:03:00Z', direction: 'outgoing', phoneNumber: '+255 7XX XXX 464', durationSeconds: 46, simLabel: 'Personal · Airtel' },
  { id: 'activity-call-12', type: 'call', title: 'Joseph L.', subtitle: 'Missed call', createdAt: '2026-11-27T08:55:00Z', direction: 'missed', phoneNumber: '+255 7XX XXX 730', durationSeconds: 0, simLabel: 'Work · Yas' },
  { id: 'activity-message-1', type: 'message', title: 'Amina Joseph', subtitle: 'Are we still meeting at 3?', createdAt: '2026-12-05T09:45:00Z', phoneNumber: '+255 7XX XXX 114', unread: true, messages: [
    { id: 'msg-1-0a', sender: 'me', body: 'Morning Amina. I have the notes ready.', createdAt: '2026-12-05T08:10:00Z' },
    { id: 'msg-1-0b', sender: 'them', body: 'Perfect, I will bring the updated schedule.', createdAt: '2026-12-05T08:14:00Z' },
    { id: 'msg-1-0c', sender: 'me', body: 'Should I print a copy for everyone?', createdAt: '2026-12-05T08:22:00Z' },
    { id: 'msg-1-0d', sender: 'them', body: 'A digital copy is fine. Thank you!', createdAt: '2026-12-05T08:27:00Z' },
    { id: 'msg-1-0e', sender: 'me', body: 'Great. See you this afternoon.', createdAt: '2026-12-05T08:32:00Z' },
    { id: 'msg-1-1', sender: 'them', body: 'Good morning! Are we still meeting at 3?', createdAt: '2026-12-05T09:45:00Z' },
  ] },
  { id: 'activity-message-2', type: 'message', title: 'Baraka M.', subtitle: 'I will send the details later.', createdAt: '2026-12-04T17:22:00Z', phoneNumber: '+255 7XX XXX 286', unread: false, messages: [
    { id: 'msg-2-0a', sender: 'them', body: 'Hello, are you free to talk today?', createdAt: '2026-12-04T15:44:00Z' },
    { id: 'msg-2-0b', sender: 'me', body: 'Yes, after lunch works for me.', createdAt: '2026-12-04T15:49:00Z' },
    { id: 'msg-2-0c', sender: 'them', body: 'Good. I will share the location.', createdAt: '2026-12-04T16:12:00Z' },
    { id: 'msg-2-1', sender: 'them', body: 'Did you get the address?', createdAt: '2026-12-04T17:10:00Z' },
    { id: 'msg-2-2', sender: 'me', body: 'Yes, thank you. See you tomorrow.', createdAt: '2026-12-04T17:16:00Z' },
    { id: 'msg-2-3', sender: 'them', body: 'I will send the details later.', createdAt: '2026-12-04T17:22:00Z' },
  ] },
  { id: 'activity-message-3', type: 'message', title: 'Neema K.', subtitle: 'Thanks for checking in!', createdAt: '2026-12-03T13:08:00Z', phoneNumber: '+255 7XX XXX 593', unread: false, messages: [
    { id: 'msg-3-0a', sender: 'them', body: 'The bus got in early this morning.', createdAt: '2026-12-03T10:12:00Z' },
    { id: 'msg-3-0b', sender: 'me', body: 'Glad you arrived safely.', createdAt: '2026-12-03T10:18:00Z' },
    { id: 'msg-3-0c', sender: 'them', body: 'Everything went smoothly.', createdAt: '2026-12-03T10:26:00Z' },
    { id: 'msg-3-1', sender: 'me', body: 'Hope your trip went well.', createdAt: '2026-12-03T12:58:00Z' },
    { id: 'msg-3-2', sender: 'them', body: 'Thanks for checking in!', createdAt: '2026-12-03T13:08:00Z' },
  ] },
  { id: 'activity-message-4', type: 'message', title: 'Juma Ally', subtitle: 'The package arrived safely.', createdAt: '2026-12-02T18:20:00Z', phoneNumber: '+255 7XX XXX 742', unread: true, messages: [
    { id: 'msg-4-1', sender: 'me', body: 'Please let me know when it arrives.', createdAt: '2026-12-02T12:30:00Z' },
    { id: 'msg-4-2', sender: 'them', body: 'I will check this afternoon.', createdAt: '2026-12-02T12:38:00Z' },
    { id: 'msg-4-3', sender: 'me', body: 'Thanks Juma.', createdAt: '2026-12-02T12:42:00Z' },
    { id: 'msg-4-4', sender: 'them', body: 'The package arrived safely.', createdAt: '2026-12-02T18:20:00Z' },
  ] },
  { id: 'activity-message-5', type: 'message', title: 'Sara M.', subtitle: 'See you on Saturday!', createdAt: '2026-12-01T19:05:00Z', phoneNumber: '+255 7XX XXX 308', unread: false, messages: [
    { id: 'msg-5-1', sender: 'them', body: 'Do you have plans this weekend?', createdAt: '2026-12-01T18:40:00Z' },
    { id: 'msg-5-2', sender: 'me', body: 'I am free on Saturday afternoon.', createdAt: '2026-12-01T18:47:00Z' },
    { id: 'msg-5-3', sender: 'them', body: 'Let us meet for coffee.', createdAt: '2026-12-01T18:51:00Z' },
    { id: 'msg-5-4', sender: 'me', body: 'Sounds good. See you there!', createdAt: '2026-12-01T18:58:00Z' },
    { id: 'msg-5-5', sender: 'them', body: 'See you on Saturday!', createdAt: '2026-12-01T19:05:00Z' },
  ] },
  { id: 'activity-message-6', type: 'message', title: 'David P.', subtitle: 'I have shared the document.', createdAt: '2026-11-30T14:12:00Z', phoneNumber: '+255 7XX XXX 635', unread: false, messages: [
    { id: 'msg-6-1', sender: 'me', body: 'Can you send the latest version?', createdAt: '2026-11-30T13:55:00Z' },
    { id: 'msg-6-2', sender: 'them', body: 'Yes, one moment.', createdAt: '2026-11-30T14:01:00Z' },
    { id: 'msg-6-3', sender: 'them', body: 'I have shared the document.', createdAt: '2026-11-30T14:12:00Z' },
  ] },
  { id: 'activity-message-7', type: 'message', title: 'Rehema N.', subtitle: 'That works for me.', createdAt: '2026-11-29T16:24:00Z', phoneNumber: '+255 7XX XXX 906', unread: false, messages: [
    { id: 'msg-7-1', sender: 'them', body: 'Could we move our appointment to Monday?', createdAt: '2026-11-29T16:11:00Z' },
    { id: 'msg-7-2', sender: 'me', body: 'Monday at ten works.', createdAt: '2026-11-29T16:19:00Z' },
    { id: 'msg-7-3', sender: 'them', body: 'That works for me.', createdAt: '2026-11-29T16:24:00Z' },
  ] },
  { id: 'activity-message-8', type: 'message', title: 'Musa A.', subtitle: 'I will be there in ten minutes.', createdAt: '2026-11-28T11:06:00Z', phoneNumber: '+255 7XX XXX 472', unread: true, messages: [
    { id: 'msg-8-1', sender: 'me', body: 'We are at the entrance.', createdAt: '2026-11-28T10:54:00Z' },
    { id: 'msg-8-2', sender: 'them', body: 'I will be there in ten minutes.', createdAt: '2026-11-28T11:06:00Z' },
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
