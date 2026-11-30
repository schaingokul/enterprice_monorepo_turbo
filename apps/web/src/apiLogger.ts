import { setApiMonitor } from '@repo/api';

if (import.meta.env.DEV) {
  setApiMonitor((event) => {
    if (event.error || (event.status && event.status >= 400)) {
      console.error('[API Error]', event);
    } else {
      console.info('[API]', event);
    }
  });
}