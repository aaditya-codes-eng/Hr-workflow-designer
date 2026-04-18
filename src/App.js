import React, { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';

import Sidebar from './components/Sidebar';
import NodePanel from './components/NodePanel';
import SandboxPanel from './components/SandboxPanel';
import Toolbar from './components/Toolbar';
import CustomNode from './components/CustomNode';
import { useWorkflow } from './hooks/useWorkflow';
import { validateWorkflow } from './utils/validate';
import { NODE_COLORS } from './types/nodeTypes';

// Tell React Flow which component to use for each node type.
// All 5 types share the same CustomNode component.
const nodeTypes = {
  start: CustomNode,
  task: CustomNode,
  approval: CustomNode,
  auto: CustomNode,
  end: CustomNode,
};

function App() {
  const {
    nodes, edges,
    onNodesChange, onEdgesChange, onConnect,
    selectedNode, setSelectedNodeId,
    addNode,
    updateNodeData, updateNodeParam, changeAction,
    addKVRow, updateKVRow,
    deleteNode, clearAll,
  } = useWorkflow();

  // When user drops a node pill onto the canvas
  const onDrop = useCallback((e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('application/nodeType');
    if (!type) return;

    // Convert screen coords to React Flow canvas coords
    const bounds = e.currentTarget.getBoundingClientRect();
    const position = {
      x: e.clientX - bounds.left - 80,
      y: e.clientY - bounds.top - 30,
    };
    addNode(type, position);
  }, [addNode]);

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  // Select node when clicked on canvas
  const onNodeClick = useCallback((_, node) => {
    setSelectedNodeId(node.id);
  }, [setSelectedNodeId]);

  // Deselect when clicking empty canvas
  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const handleValidate = () => {
    const errors = validateWorkflow(nodes, edges);
    if (errors.length === 0) {
      alert('✓ Workflow is valid!');
    } else {
      alert('Validation errors:\n\n' + errors.join('\n'));
    }
  };

  const handleExport = () => {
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
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Left: Node type sidebar */}
      <Sidebar />

      {/* Center: Canvas area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Toolbar
          onValidate={handleValidate}
          onTest={() => {}} // SandboxPanel handles this internally
          onClear={clearAll}
          onExport={handleExport}
        />

        {/* React Flow canvas */}
        <div style={{ flex: 1 }} onDrop={onDrop} onDragOver={onDragOver}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            deleteKeyCode="Delete"
          >
            <Background color="#e5e7eb" gap={20} />
            <Controls />
            <MiniMap
              nodeColor={(n) => NODE_COLORS[n.type] || '#ccc'}
              style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 8 }}
            />
          </ReactFlow>
        </div>

        {/* Bottom: Test / Sandbox panel */}
        <SandboxPanel nodes={nodes} edges={edges} />
      </div>

      {/* Right: Node edit panel */}
      <NodePanel
        node={selectedNode}
        updateNodeData={updateNodeData}
        updateNodeParam={updateNodeParam}
        changeAction={changeAction}
        addKVRow={addKVRow}
        updateKVRow={updateKVRow}
        deleteNode={deleteNode}
      />
    </div>
  );
}

export default App;
