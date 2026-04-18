import React from 'react';

function Toolbar({ onValidate, onTest, onClear, onExport }) {
  return (
    <div style={styles.toolbar}>
      <div style={styles.left}>
        <span style={styles.title}>Canvas</span>
        <span style={styles.hint}>Drop nodes here, then drag handles to connect</span>
      </div>
      <div style={styles.right}>
        <button onClick={onValidate} style={styles.btn}>Validate</button>
        <button onClick={onTest} style={{ ...styles.btn, ...styles.btnPrimary }}>Test Workflow</button>
        <button onClick={onExport} style={styles.btn}>Export JSON</button>
        <button onClick={onClear} style={{ ...styles.btn, ...styles.btnDanger }}>Clear</button>
      </div>
    </div>
  );
}

const styles = {
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 16px',
    background: '#fff',
    borderBottom: '1px solid #e5e7eb',
    flexShrink: 0,
    zIndex: 10,
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1a1a2e',
  },
  hint: {
    fontSize: 11,
    color: '#9ca3af',
  },
  right: {
    display: 'flex',
    gap: 8,
  },
  btn: {
    padding: '6px 12px',
    fontSize: 12,
    border: '1px solid #d1d5db',
    borderRadius: 7,
    background: '#f9fafb',
    color: '#374151',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.15s',
  },
  btnPrimary: {
    background: '#2563EB',
    color: '#fff',
    border: '1px solid #2563EB',
  },
  btnDanger: {
    color: '#DC2626',
    border: '1px solid #fecaca',
  },
};

export default Toolbar;
