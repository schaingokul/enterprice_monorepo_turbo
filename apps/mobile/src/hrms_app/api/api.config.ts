
import type { ApiConfiguration } from
  '../../platform/phase_1_Core_Foundation/api/configuration/ApiConfiguration';

import type { ApiNetworkConfiguration } from
  '../../platform/phase_1_Core_Foundation/api/di/registerApiDependencies';

export const apiConfiguration: ApiConfiguration = {
  baseUrl: 'https://your-api-domain.com',
  timeoutMs: 30000,

  retry: {
    enabled: true,
    maxRetries: 2,
    retryDelayMs: 1000,
    maxRetryDelayMs: 5000,
  },
};

// Connect your actual network-monitoring adapter here.
// Do not use hardcoded connectivity values in production.
export const apiNetworkConfiguration: ApiNetworkConfiguration = {
  checkConnection: () => {
    return true; // Temporary placeholder only.
  },

  waitForConnection: async () => {
    // Replace with your actual connectivity wait implementation.
  },
};
