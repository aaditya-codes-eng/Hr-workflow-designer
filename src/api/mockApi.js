import { MOCK_ACTIONS } from '../types/nodeTypes';

// Simulates: GET /automations
// Returns the list of available automated actions
export function getAutomations() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ACTIONS);
    }, 300);
  });
}

// Simulates: POST /simulate
// Accepts a workflow object { nodes, edges } and returns a step-by-step result
export function simulateWorkflow(workflow) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const { nodes, edges } = workflow;

      // Basic validation
      if (!nodes || nodes.length === 0) {
        resolve({ error: 'No nodes found in workflow.' });
        return;
      }

      const startNode = nodes.find((n) => n.type === 'start');
      if (!startNode) {
        resolve({ error: 'Workflow must begin with a Start Node.' });
        return;
      }

      // Traverse nodes in edge order starting from start node
      const steps = [];
      let current = startNode;
      const visited = new Set();

      while (current && !visited.has(current.id)) {
        visited.add(current.id);

        let result = '';
        switch (current.type) {
          case 'start':
            result = `Workflow "${current.data.title}" initiated.`;
            break;
          case 'task':
            result = `Task "${current.data.title}" assigned to ${current.data.assignee || 'Unassigned'}.`;
            break;
          case 'approval':
            result = `Approval required from ${current.data.approverRole}. Threshold: ${current.data.threshold}.`;
            break;
          case 'auto': {
            const action = MOCK_ACTIONS.find((a) => a.id === current.data.actionId);
            result = `Executed action: "${action ? action.label : current.data.actionId}".`;
            break;
          }
          case 'end':
            result = current.data.message || 'Workflow ended.';
            break;
          default:
            result = 'Unknown node type.';
        }

        steps.push({
          nodeId: current.id,
          type: current.type,
          label: current.data.title || current.data.message || current.type,
          result,
          status: 'success',
        });

        // Find next node via edge
        const nextEdge = edges.find((e) => e.source === current.id);
        if (!nextEdge) break;
        current = nodes.find((n) => n.id === nextEdge.target);
      }

      resolve({ steps });
    }, 600);
  });
}
