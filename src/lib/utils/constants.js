export const SETTINGS = {
  people: [
    "Tazkia",
    "Leo",
    "Fidzri",
    "Fajri",
    "Zulfa",
    "Panca",
    "Dea",
    "Trisno",
    "Hasan"
  ],
  taskStatuses: [
    "To Do",
    "In Progress",
    "Hold",
    "To Review",
    "Started",
    "Overdue",
    "Canceled",
    "Completed"
  ],
  kanbanCategories: [
    "Backlog",
    "To-Do",
    "In Progress",
    "Review",
    "Done"
  ],
  projectCategories: [
    "Retail",
    "Residential",
    "Clinic",
    "Sport",
    "Restaurant"
  ],
  feedbackSources: [
    "Client",
    "Internal Team",
    "Stakeholder",
    "User"
  ],
  holidays: [],
  projectTypes: [
    "<100 sqm",
    "100-200 sqm",
    ">200 sqm"
  ],
  feedbackTypes: [
    "Bug",
    "Improvement",
    "Risk",
    "Idea"
  ],
  priorities: [
    "Very High",
    "High",
    "Medium",
    "Low",
    "Very Low"
  ],
  communicationTypes: [
    "Meeting",
    "Email",
    "Call",
    "Text"
  ],
  workingDays: [1, 2, 3, 4, 5],
  currency: "Rp"
};

export const PEOPLE = SETTINGS.people;
export const TASK_STATUSES = SETTINGS.taskStatuses;
export const KANBAN_COLUMNS = SETTINGS.kanbanCategories;
export const PROJECT_CATEGORIES = SETTINGS.projectCategories;
export const FEEDBACK_SOURCES = SETTINGS.feedbackSources;
export const PROJECT_TYPES = SETTINGS.projectTypes;
export const FEEDBACK_TYPES = SETTINGS.feedbackTypes;
export const PRIORITIES = SETTINGS.priorities;
export const COMMUNICATION_TYPES = SETTINGS.communicationTypes;
export const WORKING_DAYS = SETTINGS.workingDays;
export const CURRENCY = SETTINGS.currency;

export const STATUS_OPTIONS = SETTINGS.taskStatuses;

export const STATUS_COLORS = {
  'To Do': { bg: 'bg-slate-700/50', text: 'text-slate-300', dot: 'bg-slate-400' },
  'In Progress': { bg: 'bg-blue-900/50', text: 'text-blue-300', dot: 'bg-blue-400' },
  'Hold': { bg: 'bg-amber-900/50', text: 'text-amber-300', dot: 'bg-amber-400' },
  'To Review': { bg: 'bg-purple-900/50', text: 'text-purple-300', dot: 'bg-purple-400' },
  'Started': { bg: 'bg-cyan-900/50', text: 'text-cyan-300', dot: 'bg-cyan-400' },
  'Overdue': { bg: 'bg-red-900/50', text: 'text-red-300', dot: 'bg-red-400' },
  'Canceled': { bg: 'bg-slate-800', text: 'text-slate-400', dot: 'bg-slate-500' },
  'Completed': { bg: 'bg-green-900/50', text: 'text-green-300', dot: 'bg-green-400' },
  // Legacy aliases
  'Belum Mulai': { bg: 'bg-slate-700/50', text: 'text-slate-300', dot: 'bg-slate-400' },
  'On Progress': { bg: 'bg-blue-900/50', text: 'text-blue-300', dot: 'bg-blue-400' },
  'Selesai': { bg: 'bg-green-900/50', text: 'text-green-300', dot: 'bg-green-400' },
  'Tertunda': { bg: 'bg-red-900/50', text: 'text-red-300', dot: 'bg-red-400' },
};

export const PRIORITY_COLORS = {
  'Very High': { bg: 'bg-red-900/50', text: 'text-red-300', border: 'border-red-500/30' },
  'High': { bg: 'bg-orange-900/50', text: 'text-orange-300', border: 'border-orange-500/30' },
  'Medium': { bg: 'bg-amber-900/50', text: 'text-amber-300', border: 'border-amber-500/30' },
  'Low': { bg: 'bg-blue-900/50', text: 'text-blue-300', border: 'border-blue-500/30' },
  'Very Low': { bg: 'bg-slate-800', text: 'text-slate-300', border: 'border-slate-700' },
};

export const ROLE_OPTIONS = ['Admin', 'PM', 'SiteManager', 'Viewer'];

export const ROLE_LABELS = {
  Admin: 'Administrator',
  PM: 'Project Manager',
  SiteManager: 'Site Manager',
  Viewer: 'Viewer / Klien',
};

export const CATEGORY_COLORS = {
  A: '#f97316', B: '#3b82f6', C: '#22c55e', D: '#a855f7',
  E: '#ec4899', F: '#14b8a6', G: '#eab308', VIII: '#6366f1',
  IX: '#f43f5e', X: '#06b6d4',
};
