export interface ApiMonitorEvent {
  method: string;
  url: string;
  status?: number;
  durationMs: number;
  error?: string;
}

export type ApiMonitor = (event: ApiMonitorEvent) => void;

let monitor: ApiMonitor | undefined;

export function setApiMonitor(callback?: ApiMonitor) {
  monitor = callback;
}

export function reportApiEvent(event: ApiMonitorEvent) {
  monitor?.(event);
}