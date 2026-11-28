import type { AppEntry, ActiveTimer } from './types';

const APPS_KEY = 'att_apps';
const ACTIVE_KEY = 'att_active';

export const APP_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316',
  '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
];

export function loadApps(): AppEntry[] {
  try {
    return JSON.parse(localStorage.getItem(APPS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveApps(apps: AppEntry[]): void {
  localStorage.setItem(APPS_KEY, JSON.stringify(apps));
}

export function loadActive(): ActiveTimer | null {
  try {
    return JSON.parse(localStorage.getItem(ACTIVE_KEY) || 'null');
  } catch {
    return null;
  }
}

export function saveActive(active: ActiveTimer | null): void {
  if (active) {
    localStorage.setItem(ACTIVE_KEY, JSON.stringify(active));
  } else {
    localStorage.removeItem(ACTIVE_KEY);
  }
}

export function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function formatDurationShort(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return `<1m`;
}

export function formatDate(ms: number): string {
  return new Date(ms).toLocaleString();
}

export function getRandomColor(used: string[]): string {
  const available = APP_COLORS.filter(c => !used.includes(c));
  if (available.length > 0) return available[Math.floor(Math.random() * available.length)];
  return APP_COLORS[Math.floor(Math.random() * APP_COLORS.length)];
}

export function exportData(apps: AppEntry[]): void {
  const json = JSON.stringify(apps, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `time-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importData(json: string): AppEntry[] | null {
  try {
    const data = JSON.parse(json);
    if (!Array.isArray(data)) return null;
    return data as AppEntry[];
  } catch {
    return null;
  }
}
