import { QueryClient } from '@tanstack/react-query';

import { reactQueryConfig } from '../config/reactQueryConfig';

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: reactQueryConfig,
  });
}