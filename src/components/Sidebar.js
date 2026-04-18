import React from 'react';
import { NODE_TYPES, NODE_LABELS, NODE_COLORS } from '../types/nodeTypes';

// Each pill is draggable. On drop over the canvas, App.js reads the type.
function Sidebar() {
  const onDragStart = (e, nodeType) => {
    e.dataTransfer.setData('application/nodeType', nodeType);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        <div style={styles.logo}>WF</div>
        <div>
          <div style={styles.title}>Workflow Builder</div>
          <div style={styles.subtitle}>Tredence Analytics</div>
        </div>
      </div>

      <div style={styles.section}>Node Types</div>
      <div style={styles.hint}>Drag a node onto the canvas →</div>

      {Object.values(NODE_TYPES).map((type) => (
        <div
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          style={{
            ...styles.pill,
            borderLeft: `3px solid ${NODE_COLORS[type]}`,
          }}
        >
          <div
            style={{
              ...styles.dot,
              background: NODE_COLORS[type],
            }}
          />
          <span style={styles.pillLabel}>{NODE_LABELS[type]}</span>
        </div>
      ))}

      <div style={styles.footer}>
        <div style={styles.footerText}>Click a node to edit properties</div>
        <div style={styles.footerText}>Drag handles to connect nodes</div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 210,
    background: '#fff',
    borderRight: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    height: '100vh',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '14px 14px 12px',
    borderBottom: '1px solid #e5e7eb',
  },
  logo: {
    width: 34,
    height: 34,
    background: '#2563EB',
    color: '#fff',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: 13,
    flexShrink: 0,
  },
  title: { fontSize: 13, fontWeight: 700, color: '#1a1a2e' },
  subtitle: { fontSize: 11, color: '#6b7280' },
  section: {
    fontSize: 11,
    fontWeight: 600,
    color: '#9ca3af',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    padding: '14px 14px 4px',
  },
  hint: {
    fontSize: 11,
    color: '#9ca3af',
    padding: '0 14px 10px',
  },
  pill: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '9px 14px',
    cursor: 'grab',
    borderBottom: '1px solid #f3f4f6',
    userSelect: 'none',
    transition: 'background 0.15s',
    background: '#fff',
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: '50%',
    flexShrink: 0,
  },
  pillLabel: {
    fontSize: 13,
    color: '#374151',
  },
  footer: {
    marginTop: 'auto',
    padding: '12px 14px',
    borderTop: '1px solid #e5e7eb',
  },
  footerText: {
    fontSize: 11,
    color: '#9ca3af',
    marginBottom: 4,
    lineHeight: 1.5,
  },
};

export default Sidebar;
