import React from 'react';
import { NODE_LABELS, NODE_COLORS, MOCK_ACTIONS, APPROVER_ROLES } from '../types/nodeTypes';

// ── Small reusable field components ──────────────────────────────────────────

function FieldGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={styles.label}>{label}</label>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, type = 'text' }) {
  return (
    <input
      type={type}
      value={value || ''}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      style={styles.input}
    />
  );
}

function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value || ''}
      placeholder={placeholder}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
      style={{ ...styles.input, resize: 'vertical' }}
    />
  );
}

function SelectInput({ value, onChange, options }) {
  return (
    <select value={value || ''} onChange={(e) => onChange(e.target.value)} style={styles.input}>
      {options.map((o) => (
        <option key={typeof o === 'string' ? o : o.value} value={typeof o === 'string' ? o : o.value}>
          {typeof o === 'string' ? o : o.label}
        </option>
      ))}
    </select>
  );
}

// Key-Value pair table (for metadata / custom fields)
function KVTable({ pairs, onAdd, onUpdate }) {
  return (
    <div>
      {(pairs || []).map((pair, i) => (
        <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
          <input
            placeholder="key"
            value={pair.k || ''}
            onChange={(e) => onUpdate(i, 'k', e.target.value)}
            style={{ ...styles.input, flex: 1 }}
          />
          <input
            placeholder="value"
            value={pair.v || ''}
            onChange={(e) => onUpdate(i, 'v', e.target.value)}
            style={{ ...styles.input, flex: 1 }}
          />
        </div>
      ))}
      <button onClick={onAdd} style={styles.addBtn}>+ Add row</button>
    </div>
  );
}

// ── Main Panel ────────────────────────────────────────────────────────────────

function NodePanel({ node, updateNodeData, updateNodeParam, changeAction, addKVRow, updateKVRow, deleteNode }) {
  if (!node) {
    return (
      <div style={styles.panel}>
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>←</div>
          <div style={styles.emptyText}>Click a node on the canvas to edit its properties</div>
        </div>
      </div>
    );
  }

  const { id, type, data } = node;
  const color = NODE_COLORS[type];

  return (
    <div style={styles.panel}>
      {/* Panel header */}
      <div style={{ ...styles.panelHeader, borderLeft: `3px solid ${color}` }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{NODE_LABELS[type]}</div>
        <div style={{ fontSize: 11, color: '#6b7280' }}>Node ID: {id}</div>
      </div>

      <div style={styles.formArea}>

        {/* ── START NODE FORM ── */}
        {type === 'start' && (
          <>
            <FieldGroup label="Workflow Title *">
              <TextInput
                value={data.title}
                onChange={(v) => updateNodeData(id, 'title', v)}
                placeholder="My Workflow"
              />
            </FieldGroup>
            <FieldGroup label="Metadata (key-value pairs)">
              <KVTable
                pairs={data.meta}
                onAdd={() => addKVRow(id, 'meta')}
                onUpdate={(i, f, v) => updateKVRow(id, 'meta', i, f, v)}
              />
            </FieldGroup>
          </>
        )}

        {/* ── TASK NODE FORM ── */}
        {type === 'task' && (
          <>
            <FieldGroup label="Title *">
              <TextInput
                value={data.title}
                onChange={(v) => updateNodeData(id, 'title', v)}
                placeholder="Task title"
              />
            </FieldGroup>
            <FieldGroup label="Description">
              <TextArea
                value={data.description}
                onChange={(v) => updateNodeData(id, 'description', v)}
                placeholder="Describe this task..."
              />
            </FieldGroup>
            <FieldGroup label="Assignee">
              <TextInput
                value={data.assignee}
                onChange={(v) => updateNodeData(id, 'assignee', v)}
                placeholder="e.g. john@company.com"
              />
            </FieldGroup>
            <FieldGroup label="Due Date">
              <TextInput
                type="date"
                value={data.dueDate}
                onChange={(v) => updateNodeData(id, 'dueDate', v)}
              />
            </FieldGroup>
            <FieldGroup label="Custom Fields (key-value)">
              <KVTable
                pairs={data.custom}
                onAdd={() => addKVRow(id, 'custom')}
                onUpdate={(i, f, v) => updateKVRow(id, 'custom', i, f, v)}
              />
            </FieldGroup>
          </>
        )}

        {/* ── APPROVAL NODE FORM ── */}
        {type === 'approval' && (
          <>
            <FieldGroup label="Title">
              <TextInput
                value={data.title}
                onChange={(v) => updateNodeData(id, 'title', v)}
                placeholder="Approval step"
              />
            </FieldGroup>
            <FieldGroup label="Approver Role">
              <SelectInput
                value={data.approverRole}
                onChange={(v) => updateNodeData(id, 'approverRole', v)}
                options={APPROVER_ROLES}
              />
            </FieldGroup>
            <FieldGroup label="Auto-Approve Threshold">
              <TextInput
                type="number"
                value={data.threshold}
                onChange={(v) => updateNodeData(id, 'threshold', Number(v))}
              />
            </FieldGroup>
            <FieldGroup label="Options">
              <label style={styles.checkRow}>
                <input
                  type="checkbox"
                  checked={!!data.summaryFlag}
                  onChange={(e) => updateNodeData(id, 'summaryFlag', e.target.checked)}
                  style={{ marginRight: 8 }}
                />
                <span style={{ fontSize: 13, color: '#374151' }}>Show summary flag</span>
              </label>
            </FieldGroup>
          </>
        )}

        {/* ── AUTOMATED STEP NODE FORM ── */}
        {type === 'auto' && (
          <>
            <FieldGroup label="Title">
              <TextInput
                value={data.title}
                onChange={(v) => updateNodeData(id, 'title', v)}
                placeholder="Step name"
              />
            </FieldGroup>
            <FieldGroup label="Action">
              <SelectInput
                value={data.actionId}
                onChange={(v) => changeAction(id, v)}
                options={MOCK_ACTIONS.map((a) => ({ value: a.id, label: a.label }))}
              />
            </FieldGroup>

            {/* Dynamic params based on selected action */}
            {(() => {
              const action = MOCK_ACTIONS.find((a) => a.id === data.actionId);
              if (!action) return null;
              return action.params.map((param) => (
                <FieldGroup key={param} label={param.charAt(0).toUpperCase() + param.slice(1)}>
                  <TextInput
                    value={(data.params || {})[param] || ''}
                    onChange={(v) => updateNodeParam(id, param, v)}
                    placeholder={`Enter ${param}`}
                  />
                </FieldGroup>
              ));
            })()}
          </>
        )}

        {/* ── END NODE FORM ── */}
        {type === 'end' && (
          <FieldGroup label="End Message">
            <TextInput
              value={data.message}
              onChange={(v) => updateNodeData(id, 'message', v)}
              placeholder="Workflow complete."
            />
          </FieldGroup>
        )}

        {/* Delete button */}
        <button onClick={() => deleteNode(id)} style={styles.deleteBtn}>
          Delete Node
        </button>
      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  panel: {
    width: 250,
    background: '#fff',
    borderLeft: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    overflow: 'hidden',
  },
  panelHeader: {
    padding: '14px 16px',
    borderBottom: '1px solid #e5e7eb',
    background: '#fafafa',
  },
  formArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
  },
  label: {
    display: 'block',
    fontSize: 11,
    fontWeight: 600,
    color: '#6b7280',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  input: {
    width: '100%',
    padding: '7px 10px',
    fontSize: 13,
    border: '1px solid #d1d5db',
    borderRadius: 7,
    background: '#f9fafb',
    color: '#1a1a2e',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s',
  },
  addBtn: {
    fontSize: 12,
    color: '#2563EB',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    marginTop: 4,
  },
  checkRow: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  },
  deleteBtn: {
    width: '100%',
    padding: '8px',
    marginTop: 20,
    background: '#fff',
    color: '#DC2626',
    border: '1px solid #fecaca',
    borderRadius: 7,
    fontSize: 13,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    padding: 24,
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: 28,
    color: '#d1d5db',
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 13,
    color: '#9ca3af',
    lineHeight: 1.6,
  },
};

export default NodePanel;
