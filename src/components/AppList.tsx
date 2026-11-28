import type { AppEntry, ActiveTimer } from '../types';
import { formatDuration } from '../storage';

interface Props {
  apps: AppEntry[];
  active: ActiveTimer | null;
  getLiveSeconds: (appId: string) => number;
  onStart: (appId: string) => void;
  onStop: () => void;
  onDelete: (appId: string) => void;
  onViewSessions: (app: AppEntry) => void;
  onAdd: () => void;
}

export function AppList({ apps, active, getLiveSeconds, onStart, onStop, onDelete, onViewSessions, onAdd }: Props) {
  return (
    <div className="app-list-view">
      <div className="list-header">
        <h2>Your Apps</h2>
        <button className="add-btn" onClick={onAdd}>+ Add App</button>
      </div>

      {apps.length === 0 ? (
        <div className="card empty-card">
          <div className="empty-icon">📱</div>
          <p>No apps tracked yet.</p>
          <button className="add-btn" onClick={onAdd}>+ Add your first app</button>
        </div>
      ) : (
        <div className="app-cards">
          {apps.map(app => {
            const isActive = active?.appId === app.id;
            const live = getLiveSeconds(app.id);
            const total = app.totalSeconds + live;
            const sessionCount = app.sessions.length + (isActive ? 1 : 0);
            return (
              <div key={app.id} className={`card app-card ${isActive ? 'app-card-active' : ''}`} style={{ '--app-color': app.color } as React.CSSProperties}>
                <div className="app-card-top">
                  <div className="app-card-identity">
                    <div className="app-color-swatch" style={{ background: app.color }} />
                    <div>
                      <div className="app-card-name">{app.name}</div>
                      <div className="app-card-meta">{sessionCount} session{sessionCount !== 1 ? 's' : ''}</div>
                    </div>
                  </div>
                  {isActive && <span className="live-badge">● LIVE</span>}
                </div>

                <div className="app-card-time">{formatDuration(total)}</div>

                <div className="app-card-actions">
                  <button
                    className={isActive ? 'btn-stop' : 'btn-start'}
                    onClick={() => isActive ? onStop() : onStart(app.id)}
                  >
                    {isActive ? '■ Stop' : '▶ Start'}
                  </button>
                  <button className="btn-secondary" onClick={() => onViewSessions(app)}>History</button>
                  <button className="btn-danger" onClick={() => {
                    if (confirm(`Delete "${app.name}" and all its data?`)) onDelete(app.id);
                  }}>🗑</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
