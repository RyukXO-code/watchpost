import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0a0a0b; --surface: #111113; --surface2: #1a1a1d;
    --surface3: #222226; --border: #2a2a2f; --border2: #3a3a42;
    --text: #e8e8f0; --text2: #8888a0; --text3: #55556a;
    --green: #00e676; --red: #ff3d71; --yellow: #ffea00;
    --blue: #00b0ff; --accent: #7c5cfc;
  }
  body { background: var(--bg); color: var(--text); font-family: 'JetBrains Mono', monospace; }
  .app { display: flex; flex-direction: column; min-height: 100vh; }
  .header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 28px; height: 56px; background: var(--surface);
    border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 100;
  }
  .logo { display: flex; align-items: center; gap: 10px; }
  .logo-icon { width: 28px; height: 28px; background: var(--accent); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; }
  .logo-text { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; letter-spacing: 0.05em; }
  .logo-badge { font-size: 9px; padding: 2px 7px; background: #7c5cfc22; color: var(--accent); border: 1px solid var(--accent); border-radius: 999px; letter-spacing: 0.1em; text-transform: uppercase; }
  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 6px; border: none; cursor: pointer; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 600; transition: all 0.15s; }
  .btn-primary { background: var(--accent); color: #fff; }
  .btn-primary:hover { background: #9575ff; }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-ghost { background: transparent; color: var(--text2); border: 1px solid var(--border2); }
  .btn-ghost:hover { color: var(--text); background: var(--surface2); }
  .btn-sm { padding: 4px 10px; font-size: 10px; }
  .stat-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border-bottom: 1px solid var(--border); }
  .stat-card { background: var(--surface); padding: 16px 24px; }
  .stat-label { font-size: 10px; color: var(--text3); text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 4px; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; }
  .stat-sub { font-size: 10px; color: var(--text2); margin-top: 4px; }
  .main { display: grid; grid-template-columns: 1fr 340px; flex: 1; }
  .left-panel { border-right: 1px solid var(--border); }
  .right-panel { background: var(--surface); overflow-y: auto; }
  .section-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid var(--border); position: sticky; top: 0; background: var(--bg); z-index: 10; }
  .section-title { font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: var(--text2); }
  .endpoint-row { display: grid; grid-template-columns: 10px 60px 1fr 80px 80px 36px; align-items: center; gap: 12px; padding: 13px 20px; border-bottom: 1px solid var(--border); cursor: pointer; transition: background 0.1s; }
  .endpoint-row:hover { background: var(--surface); }
  .endpoint-row.selected { background: var(--surface2); border-left: 2px solid var(--accent); }
  .status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .dot-up { background: var(--green); box-shadow: 0 0 6px var(--green); animation: pulse 2s infinite; }
  .dot-down { background: var(--red); box-shadow: 0 0 6px var(--red); }
  .dot-pending { background: var(--text3); }
  @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.5} }
  .method-badge { font-size: 9px; font-weight: 700; padding: 3px 7px; border-radius: 4px; text-transform: uppercase; text-align: center; }
  .method-GET { background: #00b0ff18; color: #00b0ff; border: 1px solid #00b0ff44; }
  .method-POST { background: #00e67618; color: #00e676; border: 1px solid #00e67644; }
  .method-PUT { background: #ffea0018; color: #ffea00; border: 1px solid #ffea0044; }
  .method-DELETE { background: #ff3d7118; color: #ff3d71; border: 1px solid #ff3d7144; }
  .method-PATCH { background: #7c5cfc22; color: #7c5cfc; border: 1px solid #7c5cfc44; }
  .endpoint-url { font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .endpoint-name { font-size: 10px; color: var(--text2); margin-top: 2px; }
  .detail-header { padding: 20px; border-bottom: 1px solid var(--border); }
  .detail-name { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; }
  .detail-url { font-size: 11px; color: var(--text2); word-break: break-all; margin-top: 4px; }
  .detail-meta { display: flex; gap: 8px; align-items: center; margin-top: 10px; flex-wrap: wrap; }
  .detail-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--border); border-bottom: 1px solid var(--border); }
  .detail-stat { background: var(--surface); padding: 14px 16px; }
  .detail-stat-label { font-size: 9px; color: var(--text3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px; }
  .detail-stat-value { font-size: 18px; font-weight: 700; font-family: 'Syne', sans-serif; }
  .tag { display: inline-flex; align-items: center; padding: 3px 9px; border-radius: 999px; font-size: 9px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
  .tag-up { background: #00e67622; color: var(--green); border: 1px solid #00e67644; }
  .tag-down { background: #ff3d7122; color: var(--red); border: 1px solid #ff3d7144; }
  .tag-pending { background: var(--surface3); color: var(--text3); border: 1px solid var(--border); }
  .log-row { display: flex; align-items: center; gap: 10px; padding: 9px 16px; border-bottom: 1px solid var(--border); font-size: 10px; }
  .log-time { color: var(--text3); width: 75px; flex-shrink: 0; }
  .log-status { width: 36px; flex-shrink: 0; font-weight: 700; }
  .log-latency { width: 60px; flex-shrink: 0; color: var(--text2); text-align: right; }
  .log-msg { flex: 1; color: var(--text2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .s-2xx { color: var(--green); } .s-4xx { color: var(--yellow); } .s-5xx { color: var(--red); } .s-0 { color: var(--text3); }
  .modal-overlay { position: fixed; inset: 0; background: #0009; z-index: 200; display: flex; align-items: center; justify-content: center; }
  .modal { background: var(--surface); border: 1px solid var(--border2); border-radius: 12px; width: 480px; max-width: 95vw; overflow: hidden; }
  .modal-header { padding: 18px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; }
  .modal-body { padding: 20px; display: flex; flex-direction: column; gap: 14px; }
  .modal-footer { padding: 14px 20px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 8px; }
  .form-group { display: flex; flex-direction: column; gap: 5px; }
  .form-label { font-size: 10px; color: var(--text3); text-transform: uppercase; letter-spacing: 0.1em; }
  .form-input { background: var(--surface3); border: 1px solid var(--border2); border-radius: 6px; color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 8px 12px; outline: none; transition: border-color 0.15s; width: 100%; }
  .form-input:focus { border-color: var(--accent); }
  .form-select { background: var(--surface3); border: 1px solid var(--border2); border-radius: 6px; color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 8px 12px; outline: none; cursor: pointer; width: 100%; }
  .form-row { display: flex; gap: 8px; }
  .delete-btn { background: none; border: none; cursor: pointer; color: var(--text3); padding: 4px; border-radius: 4px; font-size: 16px; transition: color 0.15s; }
  .delete-btn:hover { color: var(--red); }
  .empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; gap: 12px; color: var(--text3); }
  .empty-icon { font-size: 36px; opacity: 0.3; }
  .empty-text { font-size: 11px; text-align: center; line-height: 1.8; }
  .live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); animation: pulse 1.5s infinite; flex-shrink: 0; }
  .error-bar { background: #ff3d7118; border-bottom: 1px solid #ff3d7144; padding: 8px 20px; font-size: 11px; color: var(--red); }
  .chart-wrap { padding: 16px; border-bottom: 1px solid var(--border); }
  .chart-label { font-size: 9px; color: var(--text3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 10px; }
  .uptime-blocks { display: flex; gap: 3px; margin-top: 8px; }
  .uptime-block { flex: 1; height: 28px; border-radius: 3px; }
`;

function latencyColor(ms) {
  if (!ms) return "var(--text3)";
  if (ms < 300) return "var(--green)";
  if (ms < 700) return "var(--yellow)";
  return "var(--red)";
}

function formatTime(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function statusClass(s) {
  if (!s) return "s-0";
  if (s >= 500) return "s-5xx";
  if (s >= 400) return "s-4xx";
  return "s-2xx";
}

function LatencyChart({ history }) {
  const valid = history.filter(h => h.latency_ms > 0);
  if (valid.length < 2) return null;
  const max = Math.max(...valid.map(h => h.latency_ms));
  const w = 280, h = 50;
  const pts = valid.slice(-20).map((e, i, arr) => ({
    x: (i / (arr.length - 1)) * w,
    y: h - (e.latency_ms / max) * (h - 6) - 3,
  }));
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  return (
    <div className="chart-wrap">
      <div className="chart-label">Response Time (last 20 checks)</div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: 50, overflow: "visible" }}>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c5cfc" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7c5cfc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={d + ` L${pts[pts.length - 1].x},${h} L0,${h} Z`} fill="url(#lg)" />
        <path d={d} fill="none" stroke="#7c5cfc" strokeWidth="1.5" />
        {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#7c5cfc" />)}
      </svg>
    </div>
  );
}

function UptimeBlocks({ history }) {
  const blocks = history.slice(-30);
  const good = blocks.filter(b => b.status_code && b.status_code < 500).length;
  return (
    <div className="chart-wrap">
      <div className="chart-label" style={{ display: "flex", justifyContent: "space-between" }}>
        <span>30-check uptime history</span>
        <span style={{ color: "var(--text2)" }}>{good}/{blocks.length} OK</span>
      </div>
      <div className="uptime-blocks">
        {blocks.map((b, i) => (
          <div key={i} className="uptime-block" style={{
            background: !b.status_code ? "var(--border)" : b.status_code >= 500 ? "var(--red)" : b.status_code >= 400 ? "var(--yellow)" : "var(--green)",
            opacity: 0.8,
          }} />
        ))}
      </div>
    </div>
  );
}

function AddModal({ onClose, onAdd, loading }) {
  const [form, setForm] = useState({ name: "", url: "", method: "GET", interval: "60" });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const valid = form.name.trim() && form.url.trim().startsWith("http");
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Add Endpoint</span>
          <button className="delete-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input className="form-input" placeholder="My API" value={form.name} onChange={set("name")} />
          </div>
          <div className="form-group">
            <label className="form-label">URL</label>
            <input className="form-input" placeholder="https://api.example.com/health" value={form.url} onChange={set("url")} />
          </div>
          <div className="form-row">
            <div className="form-group" style={{ flex: "0 0 110px" }}>
              <label className="form-label">Method</label>
              <select className="form-select" value={form.method} onChange={set("method")}>
                {["GET", "POST", "PUT", "DELETE", "PATCH"].map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Check Interval</label>
              <select className="form-select" value={form.interval} onChange={set("interval")}>
                <option value="30">Every 30s</option>
                <option value="60">Every 1 min</option>
                <option value="120">Every 2 min</option>
                <option value="300">Every 5 min</option>
              </select>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={!valid || loading} onClick={() => valid && onAdd(form)}>
            {loading ? "Adding…" : "Add Endpoint"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [endpoints, setEndpoints] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [adding, setAdding] = useState(false);
  const [checking, setChecking] = useState(null);
  const [error, setError] = useState(null);

  const fetchEndpoints = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/endpoints`);
      setEndpoints(res.data);
      setError(null);
    } catch {
      setError("Cannot reach backend — make sure FastAPI is running on port 8000");
    }
  }, []);

  // Poll every 15 seconds for fresh data
  useEffect(() => {
    fetchEndpoints();
    const t = setInterval(fetchEndpoints, 15000);
    return () => clearInterval(t);
  }, [fetchEndpoints]);

  const addEndpoint = async (form) => {
    setAdding(true);
    try {
      await axios.post(`${API}/endpoints`, {
        name: form.name, url: form.url,
        method: form.method, interval: parseInt(form.interval),
      });
      await fetchEndpoints();
      setShowAdd(false);
    } catch {
      setError("Failed to add endpoint");
    }
    setAdding(false);
  };

  const deleteEndpoint = async (id) => {
    try {
      await axios.delete(`${API}/endpoints/${id}`);
      if (selected === id) setSelected(null);
      await fetchEndpoints();
    } catch {
      setError("Failed to delete endpoint");
    }
  };

  const checkNow = async (id) => {
    setChecking(id);
    try {
      await axios.post(`${API}/endpoints/${id}/check`);
      await fetchEndpoints();
    } catch {
      setError("Check failed");
    }
    setChecking(null);
  };

  const sel = endpoints.find(e => e.id === selected);
  const totalUp = endpoints.filter(e => e.status === "up").length;
  const totalDown = endpoints.filter(e => e.status === "down").length;
  const avgLatency = Math.round(
    endpoints.filter(e => e.last_check?.latency_ms)
      .reduce((s, e) => s + e.last_check.latency_ms, 0) /
    (endpoints.filter(e => e.last_check?.latency_ms).length || 1)
  );
  const avgUptime = Math.round(
    endpoints.reduce((s, e) => s + e.uptime_pct, 0) / (endpoints.length || 1)
  );

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <header className="header">
          <div className="logo">
            <div className="logo-icon">◈</div>
            <span className="logo-text">WATCHPOST</span>
            <span className="logo-badge">open source</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="live-dot" />
            <span style={{ fontSize: 11, color: "var(--text2)" }}>
              monitoring <span style={{ color: "var(--green)", fontWeight: 600 }}>{endpoints.length}</span> endpoints
            </span>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>+ Add Endpoint</button>
          </div>
        </header>

        {error && <div className="error-bar">⚠ {error}</div>}

        <div className="stat-bar">
          {[
            { label: "Endpoints Up", value: totalUp, sub: `of ${endpoints.length} monitored`, color: "var(--green)" },
            { label: "Incidents", value: totalDown, sub: "endpoints down", color: totalDown > 0 ? "var(--red)" : "var(--text2)" },
            { label: "Avg Latency", value: `${avgLatency}ms`, sub: "across all endpoints", color: latencyColor(avgLatency) },
            { label: "Avg Uptime", value: `${avgUptime}%`, sub: "last 50 checks", color: "var(--green)" },
          ].map(s => (
            <div className="stat-card" key={s.label}>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="main">
          <div className="left-panel">
            <div className="section-header">
              <span className="section-title">Endpoints ({endpoints.length})</span>
              <button className="btn btn-ghost btn-sm" onClick={fetchEndpoints}>↻ Refresh</button>
            </div>
            {endpoints.length === 0 && (
              <div className="empty">
                <div className="empty-icon">◌</div>
                <div className="empty-text">No endpoints yet.<br />Click "+ Add Endpoint" to start monitoring.</div>
              </div>
            )}
            {endpoints.map(ep => (
              <div key={ep.id} className={`endpoint-row ${selected === ep.id ? "selected" : ""}`} onClick={() => setSelected(ep.id)}>
                <div className={`status-dot dot-${ep.status}`} />
                <span className={`method-badge method-${ep.method}`}>{ep.method}</span>
                <div>
                  <div className="endpoint-url">{ep.url}</div>
                  <div className="endpoint-name">{ep.name}</div>
                </div>
                <div style={{ textAlign: "right", fontSize: 11, color: latencyColor(ep.last_check?.latency_ms) }}>
                  {ep.last_check?.latency_ms ? `${Math.round(ep.last_check.latency_ms)}ms` : "—"}
                </div>
                <div style={{ textAlign: "right", fontSize: 11, color: ep.uptime_pct >= 95 ? "var(--green)" : ep.uptime_pct >= 80 ? "var(--yellow)" : "var(--red)" }}>
                  {ep.uptime_pct}%
                </div>
                <button className="delete-btn" onClick={e => { e.stopPropagation(); deleteEndpoint(ep.id); }}>×</button>
              </div>
            ))}
          </div>

          <div className="right-panel">
            {!sel ? (
              <div className="empty" style={{ height: "100%" }}>
                <div className="empty-icon">◈</div>
                <div className="empty-text">Select an endpoint<br />to view details & history</div>
              </div>
            ) : (
              <>
                <div className="detail-header">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div className="detail-name">{sel.name}</div>
                    <button className="btn btn-ghost btn-sm" onClick={() => checkNow(sel.id)} disabled={checking === sel.id}>
                      {checking === sel.id ? "⟳ Checking…" : "↻ Check now"}
                    </button>
                  </div>
                  <div className="detail-url">{sel.url}</div>
                  <div className="detail-meta">
                    <span className={`method-badge method-${sel.method}`}>{sel.method}</span>
                    <span className={`tag tag-${sel.status}`}>● {sel.status.toUpperCase()}</span>
                    <span style={{ fontSize: 10, color: "var(--text3)" }}>
                      checked {formatTime(sel.last_check?.checked_at)}
                    </span>
                  </div>
                </div>

                <div className="detail-stats">
                  {[
                    { label: "Last Latency", value: sel.last_check?.latency_ms ? `${Math.round(sel.last_check.latency_ms)}ms` : "—", color: latencyColor(sel.last_check?.latency_ms) },
                    { label: "Uptime", value: `${sel.uptime_pct}%`, color: sel.uptime_pct >= 95 ? "var(--green)" : sel.uptime_pct >= 80 ? "var(--yellow)" : "var(--red)" },
                    { label: "Last Status", value: sel.last_check?.status_code || "—", color: sel.status === "up" ? "var(--green)" : "var(--red)" },
                    { label: "Interval", value: `${sel.interval}s`, color: "var(--text)" },
                  ].map(s => (
                    <div className="detail-stat" key={s.label}>
                      <div className="detail-stat-label">{s.label}</div>
                      <div className="detail-stat-value" style={{ color: s.color }}>{s.value}</div>
                    </div>
                  ))}
                </div>

                <LatencyChart history={sel.history} />
                <UptimeBlocks history={sel.history} />

                <div className="section-header">
                  <span className="section-title">Check Log</span>
                  <span style={{ fontSize: 10, color: "var(--text3)" }}>{sel.history.length} entries</span>
                </div>
                {[...sel.history].reverse().map((h, i) => (
                  <div key={i} className="log-row">
                    <span className="log-time">{formatTime(h.checked_at)}</span>
                    <span className={`log-status ${statusClass(h.status_code)}`}>{h.status_code || "ERR"}</span>
                    <span className="log-latency" style={{ color: latencyColor(h.latency_ms) }}>
                      {h.latency_ms ? `${Math.round(h.latency_ms)}ms` : "—"}
                    </span>
                    <span className="log-msg">{h.message}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
      {showAdd && <AddModal onClose={() => setShowAdd(false)} onAdd={addEndpoint} loading={adding} />}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "14px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "var(--surface)",
      }}>
        <span style={{ fontSize: 11, color: "var(--text3)" }}>
          WATCHPOST v0.1.0 — Open Source API Monitoring
        </span>
        <span style={{ fontSize: 11, color: "var(--text3)", display: "flex", gap: 16 }}>
          Built by{" "}
          <a href="https://github.com/RyukXO-code" target="_blank" rel="noreferrer"
            style={{ color: "var(--accent)", textDecoration: "none" }}>
            Sagnik Chakraborty
          </a>
          <a href="https://www.linkedin.com/in/sagnik-chakraborty-a56813338/" target="_blank" rel="noreferrer"
            style={{ color: "var(--text2)", textDecoration: "none" }}>
            LinkedIn
          </a>
          <a href="https://github.com/RyukXO-code/watchpost" target="_blank" rel="noreferrer"
            style={{ color: "var(--text2)", textDecoration: "none" }}>
            GitHub
          </a>
        </span>
      </footer>
    </>
  );
}