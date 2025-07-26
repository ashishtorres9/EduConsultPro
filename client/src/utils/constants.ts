export const USER_ROLES = {
  ADMIN: 'admin',
  CONSULTANT: 'consultant', 
  CLIENT: 'client'
} as const;

export const PROJECT_STATUSES = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  REVIEW: 'review',
  COMPLETED: 'completed',
  ON_HOLD: 'on_hold'
} as const;

export const TASK_STATUSES = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed'
} as const;

export const TASK_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const;

export const STATUS_COLORS = {
  [PROJECT_STATUSES.NOT_STARTED]: 'bg-gray-100 text-gray-800',
  [PROJECT_STATUSES.IN_PROGRESS]: 'bg-blue-100 text-blue-800',
  [PROJECT_STATUSES.REVIEW]: 'bg-yellow-100 text-yellow-800',
  [PROJECT_STATUSES.COMPLETED]: 'bg-green-100 text-green-800',
  [PROJECT_STATUSES.ON_HOLD]: 'bg-red-100 text-red-800'
} as const;

export const PRIORITY_COLORS = {
  [TASK_PRIORITIES.LOW]: 'bg-gray-100 text-gray-800',
  [TASK_PRIORITIES.MEDIUM]: 'bg-yellow-100 text-yellow-800',
  [TASK_PRIORITIES.HIGH]: 'bg-red-100 text-red-800'
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/login',
    REGISTER: '/api/register',
    LOGOUT: '/api/logout',
    USER: '/api/user'
  },
  CLIENTS: '/api/clients',
  PROJECTS: '/api/projects',
  TASKS: '/api/tasks',
  TIME_ENTRIES: '/api/time-entries',
  REPORTS: '/api/reports',
  KNOWLEDGE: '/api/knowledge',
  NOTIFICATIONS: '/api/notifications',
  COMMENTS: '/api/comments',
  DASHBOARD: {
    STATS: '/api/dashboard/stats'
  }
} as const;