import { EnvironmentResolver } from '../foundation';

export const storageEnvironmentResolver = new EnvironmentResolver({
  environment: 'development',
  application: 'mobile-app',
  tenant: 'tenant-001',
});