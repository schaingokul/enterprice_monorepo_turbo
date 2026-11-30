import { getDeviceType } from '../utils/breakpoint.utils';

describe('Device Detection', () => {
  test('mobile device', () => {
    expect(getDeviceType(375)).toBe('mobile');
  });

  test('tablet device', () => {
    expect(getDeviceType(800)).toBe('tablet');
  });

  test('desktop device', () => {
    expect(getDeviceType(1200)).toBe('desktop');
  });
});
