export { apiFetch } from './apiClient';
export { setApiMonitor } from './apiMonitor';
export type { ApiMonitorEvent } from './apiMonitor';

export async function getUsers() {
  const url = 'https://jsonplaceholder.typicode.com/users';

  try {
    console.log('[API] Request started:', url);

    const response = await fetch(url);

    console.log('[API] Status:', response.status);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch users. HTTP status: ${response.status}`,
      );
    }

    const users = await response.json();

    console.log('[API] Users received:', users.length);

    return users;
  } catch (error) {
    console.error('[API] Request failed:', error);
    throw error;
  }
}