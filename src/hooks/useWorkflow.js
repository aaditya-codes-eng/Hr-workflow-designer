import { useState, useCallback } from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import { DEFAULT_DATA, NODE_LABELS } from '../types/nodeTypes';

let idCounter = 0;
const newId = () => `node_${++idCounter}`;

// Central hook that manages all workflow state
export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  // Add a new node at a given position
  const addNode = useCallback((type, position) => {
    const id = newId();
    const newNode = {
      id,
      type,               // maps to our custom node component
      position,
      data: {
        ...DEFAULT_DATA[type],
        label: NODE_LABELS[type],
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setSelectedNodeId(id);
  }, [setNodes]);

  // Called when user connects two nodes by dragging
  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  // Update a field inside a node's data
  const updateNodeData = useCallback((nodeId, field, value) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, [field]: value } } : n
      )
    );
  }, [setNodes]);

  // Update nested params inside auto node
  const updateNodeParam = useCallback((nodeId, paramKey, value) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, params: { ...n.data.params, [paramKey]: value } } }
          : n
      )
    );
  }, [setNodes]);

  // Reset params when action changes
  const changeAction = useCallback((nodeId, actionId) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, actionId, params: {} } }
          : n
      )
    );
  }, [setNodes]);

  // Add a key-value row (for meta / custom fields)
  const addKVRow = useCallback((nodeId, field) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, [field]: [...(n.data[field] || []), { k: '', v: '' }] } }
          : n
      )
    );
  }, [setNodes]);

  // Update a specific key-value row
  const updateKVRow = useCallback((nodeId, field, index, subfield, value) => {
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id !== nodeId) return n;
        const arr = [...(n.data[field] || [])];
        arr[index] = { ...arr[index], [subfield]: value };
        return { ...n, data: { ...n.data, [field]: arr } };
      })
    );
  }, [setNodes]);

  // Delete a node and its connected edges
  const deleteNode = useCallback((nodeId) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
    setSelectedNodeId(null);
  }, [setNodes, setEdges]);

  // Clear everything
  const clearAll = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNodeId(null);
  }, [setNodes, setEdges]);

  // Get the currently selected node object
  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || null;

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectedNode,
    setSelectedNodeId,
    addNode,
    updateNodeData,
    updateNodeParam,
    changeAction,
    addKVRow,
    updateKVRow,
    deleteNode,
    clearAll,
  };
}
