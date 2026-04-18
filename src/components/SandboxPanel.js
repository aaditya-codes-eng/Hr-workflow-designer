import React, { useState } from 'react';
import { simulateWorkflow } from '../api/mockApi';
import { validateWorkflow } from '../utils/validate';

function SandboxPanel({ nodes, edges }) {
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState([]);
  const [running, setRunning] = useState(false);

  const addLog = (type, msg) => {
    setLogs((prev) => [...prev, { type, msg, time: new Date().toLocaleTimeString() }]);
  };

  const handleValidate = () => {
    setOpen(true);
    setLogs([]);
    const errors = validateWorkflow(nodes, edges);
    if (errors.length === 0) {
      addLog('success', `✓ Workflow is valid — ${nodes.length} nodes, ${edges.length} connections`);
    } else {
      errors.forEach((e) => addLog('error', '✗ ' + e));
    }
  };

  const handleSimulate = async () => {
    setOpen(true);
    setLogs([]);
    setRunning(true);

    // First validate
    const errors = validateWorkflow(nodes, edges);
    if (errors.length > 0) {
      errors.forEach((e) => addLog('error', '✗ ' + e));
      setRunning(false);
      return;
    }

    addLog('info', '→ Serializing workflow graph...');
    await sleep(300);

    // Serialize for API
    const payload = {
      nodes: nodes.map((n) => ({ id: n.id, type: n.type, data: n.data })),
      edges: edges.map((e) => ({ source: e.source, target: e.target })),
    };

    addLog('info', `→ POST /simulate — ${payload.nodes.length} nodes sent`);
    await sleep(200);

    const result = await simulateWorkflow(payload);

    if (result.error) {
      addLog('error', '✗ ' + result.error);
    } else {
      for (let i = 0; i < result.steps.length; i++) {
        await sleep(400);
        const step = result.steps[i];
        addLog(step.status === 'success' ? 'success' : 'error',
          `[Step ${i + 1}] ${step.label} → ${step.result}`);
      }
      addLog('success', '✓ Simulation complete');
    }

    setRunning(false);
  };

  const handleExportJSON = () => {
    const data = JSON.stringify(
      { nodes: nodes.map((n) => ({ id: n.id, type: n.type, data: n.data })), edges },
      null, 2
    );
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
  };

  return (
    <div style={styles.wrap}>
      {/* Toggle bar */}
      <div style={styles.bar} onClick={() => setOpen((o) => !o)}>
        <span style={styles.barTitle}>Workflow Sandbox / Test Panel</span>
        <div style={styles.barButtons} onClick={(e) => e.stopPropagation()}>
          <button style={styles.smBtn} onClick={handleValidate}>Validate</button>
          <button style={{ ...styles.smBtn, ...styles.smBtnPrimary }} onClick={handleSimulate} disabled={running}>
            {running ? 'Running...' : 'Run Simulation'}
          </button>
          <button style={styles.smBtn} onClick={handleExportJSON}>Export JSON</button>
          <span style={styles.toggle}>{open ? '▼' : '▲'}</span>
        </div>
      </div>

      {/* Log output */}
      {open && (
        <div style={styles.logWrap}>
          {logs.length === 0 ? (
            <div style={styles.logEmpty}>Click "Validate" or "Run Simulation" to see output...</div>
          ) : (
            logs.map((log, i) => (
              <div key={i} style={{ ...styles.logLine, color: LOG_COLORS[log.type] }}>
                <span style={styles.logTime}>{log.time}</span>
                {log.msg}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

const LOG_COLORS = {
  success: '#1D9E75',
  error: '#DC2626',
  info: '#2563EB',
};

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

const styles = {
  wrap: {
    background: '#fff',
    borderTop: '1px solid #e5e7eb',
    flexShrink: 0,
  },
  bar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 16px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  barTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: '#374151',
    letterSpacing: '0.02em',
  },
  barButtons: {
    display: 'flex',
    gap: 8,
    alignItems: 'center',
  },
  smBtn: {
    padding: '4px 10px',
    fontSize: 11,
    border: '1px solid #d1d5db',
    borderRadius: 6,
    background: '#f9fafb',
    color: '#374151',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  smBtnPrimary: {
    background: '#2563EB',
    color: '#fff',
    border: '1px solid #2563EB',
  },
  toggle: {
    fontSize: 11,
    color: '#9ca3af',
    marginLeft: 4,
  },
  logWrap: {
    height: 160,
    overflowY: 'auto',
    padding: '8px 16px',
    background: '#f9fafb',
    borderTop: '1px solid #e5e7eb',
    fontFamily: 'monospace',
  },
  logLine: {
    fontSize: 12,
    padding: '3px 0',
    borderBottom: '0.5px solid #e5e7eb',
    lineHeight: 1.5,
  },
  logEmpty: {
    fontSize: 12,
    color: '#9ca3af',
  },
  logTime: {
    color: '#9ca3af',
    marginRight: 8,
    fontSize: 11,
  },
};

export default SandboxPanel;
