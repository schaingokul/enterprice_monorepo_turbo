import { reportApiEvent } from './apiMonitor';

export async function apiFetch<T>(
  url: string,
  init?: RequestInit,
): Promise<T> {
  const method = init?.method ?? 'GET';
  const startedAt = Date.now();

  try {
    const response = await fetch(url, init);

    reportApiEvent({
      method,
      url,
      status: response.status,
      durationMs: Date.now() - startedAt,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  } catch (error) {
    reportApiEvent({
      method,
      url,
      durationMs: Date.now() - startedAt,
      error: error instanceof Error ? error.message : String(error),
    });

    throw error;
  }
}