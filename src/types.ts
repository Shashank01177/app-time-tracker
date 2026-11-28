export interface AppEntry {
  id: string;
  name: string;
  color: string;
  totalSeconds: number; // cumulative all-time seconds
  sessions: Session[];
}

export interface Session {
  id: string;
  appId: string;
  startTime: number; // unix ms
  endTime: number | null; // null if running
  durationSeconds: number; // 0 if running, computed on stop
}

export interface ActiveTimer {
  appId: string;
  startTime: number; // unix ms
}
