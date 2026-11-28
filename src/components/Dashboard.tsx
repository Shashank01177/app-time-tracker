import type { AppEntry, ActiveTimer } from '../types';
import { formatDuration, formatDurationShort } from '../storage';

interface Props {
  apps: AppEntry[];
  active: ActiveTimer | null;
  getLiveSeconds: (appId: string) => number;
  onStart: (appId: string) => void;
  onStop: () => void;
  onViewSessions: (app: AppEntry) => void;
}

export function Dashboard({ apps, active, getLiveSeconds, onStart, onStop, onViewSessions }: Props) {
  const totalAllTime = apps.reduce((sum, a) => {
    const live = getLiveSeconds(a.id);
    return sum + a.totalSeconds + live;
  }, 0);

  const sorted = [...apps].sort((a, b) => {
    const aTotal = a.totalSeconds + getLiveSeconds(a.id);
    const bTotal = b.totalSeconds + getLiveSeconds(b.id);
    return bTotal - aTotal;
  });

  const topApp = sorted[0];

  return (
    <div className="dashboard">
      {/* Summary cards */}
      <div className="summary-cards">
        <div className="card stat-card">
          <div className="stat-label">Total Time (All-Time)</div>
          <div className="stat-value">{formatDuration(totalAllTime)}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Apps Tracked</div>
          <div className="stat-value">{apps.length}</div>
        </div>
        {topApp && (
          <div className="card stat-card">
            <div className="stat-label">Most Used</div>
            <div className="stat-value" style={{ color: topApp.color }}>{topApp.name}</div>
            <div className="stat-sub">{formatDuration(topApp.totalSeconds + getLiveSeconds(topApp.id))}</div>
          </div>
        )}
      </div>

      {/* Active timer banner */}
      {active && (() => {
        const app = apps.find(a => a.id === active.appId);
        const liveSeconds = getLiveSeconds(active.appId);
        return app ? (
          <div className="active-banner" style={{ borderColor: app.color }}>
            <div className="active-dot" style={{ background: app.color }} />
            <div className="active-info">
              <span className="active-name">{app.name}</span>
              <span className="active-time">{formatDuration(liveSeconds)}</span>
            </div>
            <button className="stop-btn" onClick={onStop}>■ Stop</button>
          </div>
        ) : null;
      })()}

      {/* Bar chart */}
      {apps.length > 0 && (
        <div className="card chart-card">
          <h2 className="card-title">All-Time Breakdown</h2>
          <div className="bar-chart">
            {sorted.map(app => {
              const total = app.totalSeconds + getLiveSeconds(app.id);
              const pct = totalAllTime > 0 ? (total / totalAllTime) * 100 : 0;
              return (
                <div key={app.id} className="bar-row" onClick={() => onViewSessions(app)} title="View sessions">
                  <div className="bar-label">
                    <span className="bar-dot" style={{ background: app.color }} />
                    <span className="bar-name">{app.name}</span>
                    {active?.appId === app.id && <span className="live-badge">LIVE</span>}
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${pct}%`, background: app.color }}
                    />
                  </div>
                  <div className="bar-time">{formatDurationShort(total)}</div>
                  <div className="bar-pct">{pct.toFixed(1)}%</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick start buttons */}
      <div className="card quick-card">
        <h2 className="card-title">Quick Start</h2>
        {apps.length === 0 ? (
          <p className="empty-hint">Go to <strong>Apps</strong> tab to add your first app →</p>
        ) : (
          <div className="quick-grid">
            {apps.map(app => {
              const isActive = active?.appId === app.id;
              return (
                <button
                  key={app.id}
                  className={`quick-btn ${isActive ? 'quick-btn-active' : ''}`}
                  style={{ '--app-color': app.color } as React.CSSProperties}
                  onClick={() => isActive ? onStop() : onStart(app.id)}
                >
                  <span className="quick-dot" style={{ background: app.color }} />
                  <span className="quick-name">{app.name}</span>
                  <span className="quick-status">{isActive ? '■ Stop' : '▶ Start'}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
