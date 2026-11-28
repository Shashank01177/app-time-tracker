import type { AppEntry, ActiveTimer } from '../types';
import { formatDuration, formatDate } from '../storage';

interface Props {
  app: AppEntry;
  active: ActiveTimer | null;
  getLiveSeconds: (appId: string) => number;
  onClose: () => void;
}

export function SessionsModal({ app, active, getLiveSeconds, onClose }: Props) {
  const isActive = active?.appId === app.id;
  const liveSeconds = getLiveSeconds(app.id);
  const total = app.totalSeconds + liveSeconds;

  const allSessions = isActive
    ? [
        ...app.sessions,
        {
          id: 'live',
          appId: app.id,
          startTime: active!.startTime,
          endTime: null,
          durationSeconds: liveSeconds,
        },
      ]
    : app.sessions;

  const sorted = [...allSessions].sort((a, b) => b.startTime - a.startTime);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-wide" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="app-color-swatch" style={{ background: app.color }} />
            <h2>{app.name}</h2>
            {isActive && <span className="live-badge">● LIVE</span>}
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="sessions-total">
            All-Time: <strong>{formatDuration(total)}</strong> across <strong>{allSessions.length}</strong> session{allSessions.length !== 1 ? 's' : ''}
          </div>
          <div className="sessions-list">
            {sorted.length === 0 ? (
              <p className="empty-hint">No sessions yet. Hit Start to begin!</p>
            ) : (
              sorted.map(ses => (
                <div key={ses.id} className={`session-row ${ses.endTime === null ? 'session-live' : ''}`}>
                  <div className="session-info">
                    <div className="session-date">{formatDate(ses.startTime)}</div>
                    {ses.endTime && <div className="session-end">→ {formatDate(ses.endTime)}</div>}
                  </div>
                  <div className="session-dur">
                    {ses.endTime === null
                      ? <><span className="live-dot" />  {formatDuration(liveSeconds)}</>
                      : formatDuration(ses.durationSeconds)
                    }
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
