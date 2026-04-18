// All node types used in the workflow builder
export const NODE_TYPES = {
  start: 'start',
  task: 'task',
  approval: 'approval',
  auto: 'auto',
  end: 'end',
};

// Display labels for each type
export const NODE_LABELS = {
  start: 'Start Node',
  task: 'Task Node',
  approval: 'Approval Node',
  auto: 'Automated Step',
  end: 'End Node',
};

// Colors for sidebar pills and node headers
export const NODE_COLORS = {
  start: '#1D9E75',
  task: '#2563EB',
  approval: '#D97706',
  auto: '#7C3AED',
  end: '#DC2626',
};

// Default data for each node type when first created
export const DEFAULT_DATA = {
  start: {
    title: 'My Workflow',
    meta: [],
  },
  task: {
    title: 'New Task',
    description: '',
    assignee: '',
    dueDate: '',
    custom: [],
  },
  approval: {
    title: 'Approval',
    approverRole: 'Manager',
    threshold: 1,
    summaryFlag: false,
  },
  auto: {
    title: 'Auto Step',
    actionId: 'send_email',
    params: { to: '', subject: '' },
  },
  end: {
    message: 'Workflow complete.',
  },
};

// Mock actions for Automated Step node
export const MOCK_ACTIONS = [
  { id: 'send_email',    label: 'Send Email',       params: ['to', 'subject'] },
  { id: 'generate_doc',  label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'notify_slack',  label: 'Notify Slack',      params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create Ticket',     params: ['project', 'title'] },
];

// Approver role options
export const APPROVER_ROLES = ['Manager', 'HRBP', 'Director'];
