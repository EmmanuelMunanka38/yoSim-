export type NetworkId = 'airtel' | 'halotel' | 'yas' | 'ttcl' | 'vodacom';
export type EsimStatus = 'active' | 'inactive' | 'pending' | 'failed';
export type SimType = 'eSIM' | 'Physical SIM';
export type Scenario = 'empty' | 'one' | 'multiple' | 'inactive' | 'pending' | 'failed' | 'expired' | 'no-data' | 'payment-failed' | 'no-notifications';
export type Appearance = 'light' | 'dark' | 'system';

export interface EsimProfile {
  id: string;
  networkId: NetworkId;
  nickname: string;
  phoneNumber: string;
  type: SimType;
  status: EsimStatus;
  installed: boolean;
  planId: string;
  dataTotalMb: number;
  dataUsedMb: number;
  expiresAt: string;
  preferredCalls: boolean;
  preferredSms: boolean;
  preferredData: boolean;
}
export interface Network { id: NetworkId; name: string; short: string; color: string; }
export interface Plan { id: string; networkId: NetworkId; name: string; category: 'Data' | 'Voice' | 'SMS'; allowance: string; validity: string; priceTzs: number; dataMb: number; }
export interface PaymentMethod { id: string; kind: 'mpesa' | 'airtel-money' | 'mixx' | 'card'; label: string; detail: string; }
export interface Notice { id: string; title: string; body: string; createdAt: string; read: boolean; kind: 'plan' | 'security' | 'payment' | 'system'; }
export interface Transaction { id: string; title: string; amountTzs: number; status: 'success' | 'failed' | 'pending'; createdAt: string; methodLabel: string; }
export interface CallRecord {
  id: string;
  type: 'call';
  title: string;
  subtitle: string;
  createdAt: string;
  direction: 'incoming' | 'outgoing' | 'missed' | 'ongoing';
  phoneNumber: string;
  durationSeconds: number;
  simLabel: string;
}
export interface ChatMessage { id: string; body: string; createdAt: string; sender: 'me' | 'them'; }
export interface MessageThread {
  id: string;
  type: 'message';
  title: string;
  subtitle: string;
  createdAt: string;
  phoneNumber: string;
  unread: boolean;
  messages: ChatMessage[];
}
export type ActivityRecord = CallRecord | MessageThread;
export interface Preferences { appearance: Appearance; notifications: boolean; maskNumbers: boolean; language: 'en' | 'sw'; analytics: boolean; }
export interface DemoData { profiles: EsimProfile[]; notices: Notice[]; payments: PaymentMethod[]; transactions: Transaction[]; activity: ActivityRecord[]; preferences: Preferences; scenario: Scenario; }
export interface CheckoutDraft { networkId?: NetworkId; planId?: string; paymentId?: string; existingProfileId?: string; createdProfileId?: string; result?: 'success' | 'failed'; }
export interface SimSubscription { id: string; carrierName: string; displayName: string; }
export interface DeviceCapabilities { hasTelephony: boolean; supportsEsim: boolean; canReadSubscriptions: boolean; }
export interface TelephonyService {
  getAvailableSubscriptions(): Promise<SimSubscription[]>;
  getDeviceCapabilities(): Promise<DeviceCapabilities>;
  isEsimSupported(): Promise<boolean>;
}
export interface EsimRepository {
  getAll(): Promise<EsimProfile[]>;
  getById(id: string): Promise<EsimProfile | null>;
  add(profile: EsimProfile): Promise<void>;
  update(profile: EsimProfile): Promise<void>;
  remove(id: string): Promise<void>;
}
