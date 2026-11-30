
import {
  createMMKV,
  type MMKV,
  type Configuration,
} from 'react-native-mmkv';

// ============================================================
// 1. MMKV CONFIGURATION TYPE
// ============================================================

export type MMKVConfig = Configuration;

// ============================================================
// 2. DEFAULT CONFIGURATION
// ============================================================

export const defaultMMKVConfig: MMKVConfig = {
  id: 'default-storage',
  readOnly: false,
};

// ============================================================
// 3. MMKV INSTANCE CREATION
// ============================================================

export function createMMKVStorage(
  config?: Partial<MMKVConfig>,
): MMKV {
  const options: MMKVConfig = {
    ...defaultMMKVConfig,
    ...config,
  };

  return createMMKV(options);
}
