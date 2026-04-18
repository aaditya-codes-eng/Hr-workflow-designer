# HR Workflow Designer

This is my submission for the Tredence Analytics frontend assessment. I built a visual workflow builder where HR admins can drag and drop nodes to create workflows like onboarding or leave approval, and then test them.

---

## How to Run

Make sure you have Node.js installed. Then:

```bash
npm install
npm start
```

It will open at http://localhost:3000

---

## What I Built

- A drag and drop canvas using React Flow
- 5 node types: Start, Task, Approval, Automated Step, End
- Each node has its own edit form that opens on the right when you click a node
- A mock API layer for GET /automations and POST /simulate
- A sandbox panel at the bottom to validate and simulate the workflow
- Export workflow as JSON

---

## Folder Structure

```
src/
├── api/
│   └── mockApi.js        # mock API calls (getAutomations, simulateWorkflow)
├── components/
│   ├── CustomNode.js     # the node card that renders on the canvas
│   ├── NodePanel.js      # right side edit form for each node type
│   ├── SandboxPanel.js   # bottom test panel with simulation log
│   ├── Sidebar.js        # left panel with draggable node types
│   └── Toolbar.js        # top buttons (validate, test, export, clear)
├── hooks/
│   └── useWorkflow.js    # all the workflow state in one custom hook
├── types/
│   └── nodeTypes.js      # node type names, colors, default values
├── utils/
│   └── validate.js       # validation logic
├── App.js
└── index.js
```

---

## How the App Works

You drag a node from the left sidebar onto the canvas. Click on any node to see its edit form on the right side. You can connect nodes by dragging from the bottom handle of one node to the top handle of another. Once you have a workflow, click "Run Simulation" in the bottom panel to see it execute step by step.

---

## Architecture Decisions

I put all the state in a single custom hook called `useWorkflow`. This keeps the components clean since they just call hook functions instead of managing state themselves.

I used one `CustomNode` component for all 5 node types instead of making 5 separate files. It reads the `type` prop and renders accordingly. This makes it easier to add new node types later.

The mock API is in its own file and uses the same async/await pattern a real API would use. So if someone wants to plug in a real backend later, they only need to change that one file.

Validation is a pure function that takes nodes and edges and returns a list of errors. I reuse it in both the toolbar and the sandbox panel.

---

## What's Working

- All 5 node types with their required form fields
- Key-value pairs for metadata and custom fields
- Dynamic params for the Automated Step node based on which action is selected
- Mock GET /automations returns action list
- Mock POST /simulate traverses the graph and returns step by step result
- Validation catches missing Start/End nodes, unconnected nodes, missing titles
- MiniMap and zoom controls
- Export to JSON

---

## What I Would Add If I Had More Time

- Undo and redo
- Cycle detection in the validator
- Show validation errors directly on the nodes visually
- Import workflow from JSON file
- TypeScript for better type safety across node data
- Auto layout using dagre so nodes arrange themselves nicely

---

## Tech Used

- React (Create React App)
- React Flow
- Plain CSS in JS for styling

I used Create React App instead of Vite just because I was more comfortable with it and wanted to move fast. The code itself doesn't depend on CRA in any meaningful way.

---

## Assumptions I Made

- Summary flag on Approval Node is a boolean checkbox
- Automated Step params are text inputs since the mock API gives param names as plain strings
- Simulation walks nodes in the order they are connected starting from Start Node
- No auth or persistence needed as mentioned in the spec