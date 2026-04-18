import React from 'react';
import { Handle, Position } from 'reactflow';
import { NODE_COLORS, NODE_LABELS } from '../types/nodeTypes';

// This one component renders ALL node types.
// React Flow passes `type` and `data` as props automatically.
function CustomNode({ id, type, data, selected }) {
  const color = NODE_COLORS[type] || '#888';
  const label = NODE_LABELS[type] || type;
  const title = data.title || data.message || label;

  return (
    <div
      style={{
        background: '#fff',
        border: selected ? `2px solid ${color}` : '1.5px solid #d1d5db',
        borderRadius: 10,
        padding: '10px 16px',
        minWidth: 160,
        boxShadow: selected
          ? `0 0 0 3px ${color}22`
          : '0 1px 4px rgba(0,0,0,0.08)',
        transition: 'box-shadow 0.2s',
        cursor: 'default',
      }}
    >
      {/* Top handle – incoming connections */}
      {type !== 'start' && (
        <Handle
          type="target"
          position={Position.Top}
          style={{ background: color, width: 10, height: 10 }}
        />
      )}

      {/* Colored type badge */}
      <div
        style={{
          display: 'inline-block',
          background: color + '18',
          color: color,
          fontSize: 10,
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: 20,
          marginBottom: 6,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>

      {/* Node title */}
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: '#1a1a2e',
          lineHeight: 1.4,
        }}
      >
        {title}
      </div>

      {/* Subtitle details */}
      {type === 'task' && data.assignee && (
        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 3 }}>
          👤 {data.assignee}
        </div>
      )}
      {type === 'approval' && (
        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 3 }}>
          🔏 {data.approverRole}
        </div>
      )}
      {type === 'auto' && data.actionId && (
        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 3 }}>
          ⚡ {data.actionId}
        </div>
      )}

      {/* Bottom handle – outgoing connections */}
      {type !== 'end' && (
        <Handle
          type="source"
          position={Position.Bottom}
          style={{ background: color, width: 10, height: 10 }}
        />
      )}
    </div>
  );
}

export default CustomNode;
