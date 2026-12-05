import { createScenario, networks, plans } from '../src/data/mock';

describe('demo scenarios and catalog', () => {
  it('supports empty, one, multiple, inactive, pending, failed, expired, no-data and notification states', () => {
    expect(createScenario('empty').profiles).toHaveLength(0);
    expect(createScenario('one').profiles).toHaveLength(1);
    expect(createScenario('multiple').profiles.length).toBeGreaterThan(1);
    expect(createScenario('inactive').profiles.every(p => p.status === 'inactive')).toBe(true);
    expect(createScenario('pending').profiles[0].status).toBe('pending');
    expect(createScenario('failed').profiles[0].status).toBe('failed');
    expect(createScenario('expired').profiles[0].expiresAt < '2026-01-01').toBe(true);
    expect(createScenario('no-data').profiles[0].dataUsedMb).toBe(createScenario('no-data').profiles[0].dataTotalMb);
    expect(createScenario('no-notifications').notices).toHaveLength(0);
    expect(createScenario('payment-failed').transactions[0].status).toBe('failed');
  });
  it('provides stable network and plan choices in TZS', () => {
    expect(networks.map(n => n.id)).toEqual(expect.arrayContaining(['airtel', 'halotel', 'yas', 'ttcl']));
    expect(plans.every(p => p.priceTzs > 0 && p.networkId)).toBe(true);
    expect(createScenario('multiple').profiles[0].id).toBe(createScenario('multiple').profiles[0].id);
  });
});
