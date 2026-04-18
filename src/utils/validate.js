// Validates a workflow and returns an array of error strings
export function validateWorkflow(nodes, edges) {
  const errors = [];

  if (nodes.length === 0) {
    errors.push('Canvas is empty. Add at least a Start and End node.');
    return errors;
  }

  const startNodes = nodes.filter((n) => n.type === 'start');
  const endNodes = nodes.filter((n) => n.type === 'end');

  if (startNodes.length === 0) errors.push('Missing a Start Node.');
  if (startNodes.length > 1) errors.push('Only one Start Node is allowed.');
  if (endNodes.length === 0) errors.push('Missing an End Node.');

  // Check task nodes for required title
  nodes
    .filter((n) => n.type === 'task')
    .forEach((n) => {
      if (!n.data.title || n.data.title.trim() === '') {
        errors.push(`Task Node (${n.id}) is missing a title.`);
      }
    });

  // Check for isolated nodes (no edges at all) when there are multiple nodes
  if (nodes.length > 1) {
    const connectedIds = new Set(
      edges.flatMap((e) => [e.source, e.target])
    );
    nodes.forEach((n) => {
      if (!connectedIds.has(n.id)) {
        errors.push(`Node "${n.data.title || n.data.message || n.type}" is not connected.`);
      }
    });
  }

  return errors;
}
