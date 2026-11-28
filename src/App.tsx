import { useState, useEffect, useCallback, useRef } from 'react';
import type { AppEntry, Session, ActiveTimer } from './types';
import {
  loadApps, saveApps, loadActive, saveActive,
  getRandomColor, exportData, importData,
} from './storage';
import { Dashboard } from './components/Dashboard';
import { AppList } from './components/AppList';
import { AddAppModal } from './components/AddAppModal';
import { SessionsModal } from './components/SessionsModal';
import './App.css';

type View = 'dashboard' | 'apps' | 'sessions';

function App() {
  const [apps, setApps] = useState<AppEntry[]>([]);
  const [active, setActive] = useState<ActiveTimer | null>(null);
  const [view, setView] = useState<View>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [sessionsApp, setSessionsApp] = useState<AppEntry | null>(null);
  const [tick, setTick] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    setApps(loadApps());
    setActive(loadActive());
  }, []);

  // Tick every second if a timer is running
  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [active]);

  const persist = useCallback((newApps: AppEntry[], newActive: ActiveTimer | null) => {
    setApps(newApps);
    setActive(newActive);
    saveApps(newApps);
    saveActive(newActive);
  }, []);

  const addApp = useCallback((name: string) => {
    const usedColors = apps.map(a => a.color);
    const newApp: AppEntry = {
      id: `app-${Date.now()}`,
      name: name.trim(),
      color: getRandomColor(usedColors),
      totalSeconds: 0,
      sessions: [],
    };
    const updated = [...apps, newApp];
    persist(updated, active);
  }, [apps, active, persist]);

  const deleteApp = useCallback((appId: string) => {
    // Stop if running
    let newActive = active;
    if (active?.appId === appId) newActive = null;
    const updated = apps.filter(a => a.id !== appId);
    persist(updated, newActive);
  }, [apps, active, persist]);

  const startTimer = useCallback((appId: string) => {
    // Stop any currently running timer first
    let currentApps = apps;
    if (active) {
      const elapsed = Math.floor((Date.now() - active.startTime) / 1000);
      const session: Session = {
        id: `ses-${Date.now()}`,
        appId: active.appId,
        startTime: active.startTime,
        endTime: Date.now(),
        durationSeconds: elapsed,
      };
      currentApps = apps.map(a =>
        a.id === active.appId
          ? { ...a, totalSeconds: a.totalSeconds + elapsed, sessions: [...a.sessions, session] }
          : a
      );
    }
    const newActive: ActiveTimer = { appId, startTime: Date.now() };
    persist(currentApps, newActive);
  }, [apps, active, persist]);

  const stopTimer = useCallback(() => {
    if (!active) return;
    const elapsed = Math.floor((Date.now() - active.startTime) / 1000);
    const session: Session = {
      id: `ses-${Date.now()}`,
      appId: active.appId,
      startTime: active.startTime,
      endTime: Date.now(),
      durationSeconds: elapsed,
    };
    const updated = apps.map(a =>
      a.id === active.appId
        ? { ...a, totalSeconds: a.totalSeconds + elapsed, sessions: [...a.sessions, session] }
        : a
    );
    persist(updated, null);
  }, [apps, active, persist]);

  // Live elapsed for the active timer
  const getLiveSeconds = useCallback((appId: string): number => {
    if (active?.appId !== appId) return 0;
    return Math.floor((Date.now() - active.startTime) / 1000);
  }, [active, tick]);

  const handleImport = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = importData(ev.target?.result as string);
      if (result) {
        persist(result, null);
        alert('Data imported successfully!');
      } else {
        alert('Invalid file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }, [persist]);

  const openSessions = useCallback((app: AppEntry) => {
    setSessionsApp(app);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-title">
          <span className="header-icon">⏱</span>
          <h1>AppTimer</h1>
        </div>
        <nav className="header-nav">
          <button className={view === 'dashboard' ? 'nav-btn active' : 'nav-btn'} onClick={() => setView('dashboard')}>Dashboard</button>
          <button className={view === 'apps' ? 'nav-btn active' : 'nav-btn'} onClick={() => setView('apps')}>Apps</button>
        </nav>
        <div className="header-actions">
          <button className="icon-btn" title="Export data" onClick={() => exportData(apps)}>⬇</button>
          <button className="icon-btn" title="Import data" onClick={() => fileInputRef.current?.click()}>⬆</button>
          <input ref={fileInputRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
        </div>
      </header>

      <main className="app-main">
        {view === 'dashboard' && (
          <Dashboard
            apps={apps}
            active={active}
            getLiveSeconds={getLiveSeconds}
            onStart={startTimer}
            onStop={stopTimer}
            onViewSessions={openSessions}
          />
        )}
        {view === 'apps' && (
          <AppList
            apps={apps}
            active={active}
            getLiveSeconds={getLiveSeconds}
            onStart={startTimer}
            onStop={stopTimer}
            onDelete={deleteApp}
            onViewSessions={openSessions}
            onAdd={() => setShowAddModal(true)}
          />
        )}
      </main>

      {showAddModal && (
        <AddAppModal onAdd={addApp} onClose={() => setShowAddModal(false)} />
      )}

      {sessionsApp && (
        <SessionsModal
          app={apps.find(a => a.id === sessionsApp.id) || sessionsApp}
          active={active}
          getLiveSeconds={getLiveSeconds}
          onClose={() => setSessionsApp(null)}
        />
      )}
    </div>
  );
}

export default App;
