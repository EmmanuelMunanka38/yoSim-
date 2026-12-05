import type { DeviceCapabilities, SimSubscription, TelephonyService } from '../domain/types';

export class MockTelephonyService implements TelephonyService {
  async getAvailableSubscriptions(): Promise<SimSubscription[]> { return []; }
  async getDeviceCapabilities(): Promise<DeviceCapabilities> {
    return { hasTelephony: false, supportsEsim: false, canReadSubscriptions: false };
  }
  async isEsimSupported(): Promise<boolean> { return false; }
}
export const telephonyService: TelephonyService = new MockTelephonyService();
