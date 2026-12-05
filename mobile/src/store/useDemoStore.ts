import { create } from 'zustand';
import { demoRepository } from '../data/sqliteRepository';
import { createScenario, networkById, planById } from '../data/mock';
import type { CheckoutDraft, DemoData, EsimProfile, PaymentMethod, Preferences, Scenario } from '../domain/types';

type Preferred = 'preferredCalls' | 'preferredSms' | 'preferredData';
interface DemoStore extends DemoData {
  ready: boolean;
  loading: boolean;
  error: string | null;
  clearError: () => void;
  draft: CheckoutDraft;
  initialize: () => Promise<void>;
  setScenario: (scenario: Scenario) => Promise<void>;
  updateProfile: (id: string, patch: Partial<EsimProfile>) => Promise<void>;
  removeProfile: (id: string) => Promise<void>;
  setPreferred: (id: string, field: Preferred) => Promise<void>;
  setDraft: (patch: Partial<CheckoutDraft>) => void;
  clearDraft: () => void;
  completeCheckout: (result: 'success' | 'failed') => Promise<string | null>;
  addPayment: (kind: PaymentMethod['kind']) => Promise<void>;
  removePayment: (id: string) => Promise<void>;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;
  markThreadRead: (id: string) => Promise<void>;
  sendDemoMessage: (id: string, body: string) => Promise<void>;
  updatePreferences: (patch: Partial<Preferences>) => Promise<void>;
}
const seed = createScenario('multiple');
const dataOf = (state: DemoStore): DemoData => ({
  profiles: state.profiles, notices: state.notices, payments: state.payments,
  transactions: state.transactions, activity: state.activity, preferences: state.preferences, scenario: state.scenario,
});
let initialization: Promise<void> | undefined;
let serial = 0;
const id = (prefix: string) => prefix + '-' + Date.now().toString(36) + '-' + (++serial).toString(36);

export const useDemoStore = create<DemoStore>((set, get) => {
  const save = async () => {
    try { await demoRepository.writeAll(dataOf(get())); }
    catch { set({ error: 'Could not save this demo change. It may be lost after restart.' }); }
  };
  return {
    ...seed, ready: false, loading: true, error: null, draft: {},
    clearError: () => set({ error: null }),
    initialize: async () => {
      initialization ??= (async () => {
        set({ loading: true, error: null });
        try {
          const data = await demoRepository.readAll();
          set({ ...data, ready: true, loading: false });
        } catch {
          set({ loading: false, error: 'Could not open local demo data. Please retry.' });
          initialization = undefined;
        }
      })();
      return initialization;
    },
    setScenario: async scenario => {
      set({ loading: true, error: null });
      try {
        const data = await demoRepository.loadScenario(scenario);
        set({ ...data, draft: {}, loading: false, ready: true });
      } catch { set({ loading: false, error: 'Could not load the demo scenario.' }); }
    },
    updateProfile: async (profileId, patch) => {
      set(s => ({ profiles: s.profiles.map(p => p.id === profileId ? { ...p, ...patch } : p) }));
      await save();
    },
    removeProfile: async profileId => {
      set(s => ({ profiles: s.profiles.filter(p => p.id !== profileId) }));
      await save();
    },
    setPreferred: async (profileId, field) => {
      set(s => ({ profiles: s.profiles.map(p => ({ ...p, [field]: p.id === profileId })) }));
      await save();
    },
    setDraft: patch => set(s => ({ draft: { ...s.draft, ...patch } })),
    clearDraft: () => set({ draft: {} }),
    completeCheckout: async result => {
      const { draft, profiles } = get();
      if (!draft.networkId || !draft.planId || !draft.paymentId) return null;
      const plan = planById(draft.planId);
      const payment = get().payments.find(p => p.id === draft.paymentId);
      if (!plan || !payment) return null;
      const profileId = draft.existingProfileId ?? id('demo-esim');
      const network = networkById(draft.networkId);
      const profile: EsimProfile = {
        id: profileId, networkId: draft.networkId, nickname: network.name + ' eSIM',
        phoneNumber: 'Not assigned · demo', type: 'eSIM', status: 'active', installed: true,
        planId: plan.id, dataTotalMb: plan.dataMb, dataUsedMb: 0, expiresAt: '2027-02-05',
        preferredCalls: profiles.length === 0, preferredSms: profiles.length === 0, preferredData: profiles.length === 0,
      };
      set(s => ({
        profiles: result !== 'success' ? s.profiles : draft.existingProfileId
          ? s.profiles.map(existing => existing.id === draft.existingProfileId
            ? { ...existing, planId: plan.id, dataTotalMb: plan.dataMb, dataUsedMb: 0, expiresAt: profile.expiresAt }
            : existing)
          : [...s.profiles, profile],
        transactions: [{
          id: id('demo-tx'), title: plan.name + ' · demo', amountTzs: plan.priceTzs,
          status: result, createdAt: new Date().toISOString(), methodLabel: payment.label,
        }, ...s.transactions],
        notices: s.preferences.notifications ? [{
          id: id('demo-notice'), title: result === 'success' ? 'Demo eSIM ready' : 'Demo payment failed',
          body: result === 'success' ? (draft.existingProfileId ? 'Demo plan updated locally only.' : network.name + ' was added to this local demo only.') : 'No charge was made. Try another demo method.',
          createdAt: new Date().toISOString(), read: false, kind: 'payment',
        }, ...s.notices] : s.notices,
        draft: { ...s.draft, result, createdProfileId: result === 'success' ? profileId : undefined },
      }));
      await save();
      return result === 'success' ? profileId : null;
    },
    addPayment: async kind => {
      const labels: Record<PaymentMethod['kind'], string> = {
        mpesa: 'M-Pesa', 'airtel-money': 'Airtel Money', mixx: 'Mixx by Yas', card: 'Saved bank card',
      };
      set(s => ({ payments: [...s.payments, { id: id('demo-pay'), kind, label: labels[kind], detail: kind === 'card' ? 'Demo card •••• 0000' : 'Demo wallet ••• 000' }] }));
      await save();
    },
    removePayment: async paymentId => {
      set(s => ({ payments: s.payments.filter(p => p.id !== paymentId), draft: s.draft.paymentId === paymentId ? { ...s.draft, paymentId: undefined } : s.draft }));
      await save();
    },
    markRead: async noticeId => { set(s => ({ notices: s.notices.map(n => n.id === noticeId ? { ...n, read: true } : n) })); await save(); },
    markAllRead: async () => { set(s => ({ notices: s.notices.map(n => ({ ...n, read: true })) })); await save(); },
    deleteNotice: async noticeId => { set(s => ({ notices: s.notices.filter(n => n.id !== noticeId) })); await save(); },
    markThreadRead: async threadId => {
      set(s => ({ activity: s.activity.map(item => item.type === 'message' && item.id === threadId ? { ...item, unread: false } : item) }));
      await save();
    },
    sendDemoMessage: async (threadId, body) => {
      const message = body.trim();
      if (!message) return;
      const createdAt = new Date().toISOString();
      set(s => ({ activity: s.activity.map(item => item.type === 'message' && item.id === threadId ? {
        ...item, subtitle: message, createdAt, unread: false,
        messages: [...item.messages, { id: id('demo-message'), body: message, createdAt, sender: 'me' as const }],
      } : item) }));
      await save();
    },
    updatePreferences: async patch => { set(s => ({ preferences: { ...s.preferences, ...patch } })); await save(); },
  };
});
