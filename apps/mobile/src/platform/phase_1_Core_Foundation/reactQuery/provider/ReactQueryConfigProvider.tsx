import React, { PropsWithChildren, useMemo } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';

import { createQueryClient } from '../factory/createQueryClient';

export function ReactQueryConfigProvider({
  children,
}: PropsWithChildren) {
  const queryClient = useMemo(() => {
    return createQueryClient();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}