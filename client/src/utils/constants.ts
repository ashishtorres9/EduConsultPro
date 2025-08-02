export const USER_ROLES = {
  ADMIN: 'admin',
  CONSULTANT: 'consultant', 
  CLIENT: 'client'
} as const;

// Nepal-specific constants
export const NEPAL_DISTRICTS = [
  'Kathmandu', 'Lalitpur', 'Bhaktapur', 'Chitwan', 'Kaski', 'Rupandehi',
  'Morang', 'Jhapa', 'Sunsari', 'Kailali', 'Kanchanpur', 'Dang',
  'Banke', 'Bardiya', 'Siraha', 'Saptari', 'Dhanusha', 'Mahottari',
  'Sarlahi', 'Rautahat', 'Bara', 'Parsa', 'Nawalparasi', 'Kapilvastu',
  'Arghakhanchi', 'Gulmi', 'Palpa', 'Syangja', 'Parbat', 'Baglung',
  'Myagdi', 'Mustang', 'Manang', 'Lamjung', 'Tanahun', 'Gorkha',
  'Dhading', 'Nuwakot', 'Rasuwa', 'Sindhupalchok', 'Kavrepalanchok',
  'Ramechhap', 'Dolakha', 'Sindhuli', 'Makwanpur', 'Sarlahi', 'Mahottari'
] as const;

export const NEPAL_PROVINCES = [
  'Province 1', 'Madhesh Province', 'Bagmati Province', 'Gandaki Province',
  'Lumbini Province', 'Karnali Province', 'Sudurpashchim Province'
] as const;

export const DESTINATION_COUNTRIES = [
  'Japan', 'Korea', 'Canada', 'Australia', 'USA', 'UK', 'Germany', 'New Zealand'
] as const;

// Nepal-specific currency and business constants
export const NEPAL_CURRENCY = {
  SYMBOL: 'Rs.',
  CODE: 'NPR',
  NAME: 'Nepalese Rupee'
} as const;

// Typical exchange rates (should be fetched from API in production)
export const EXCHANGE_RATES = {
  USD: 133.50,
  AUD: 85.20,
  CAD: 98.75,
  GBP: 165.30,
  EUR: 145.80,
  JPY: 0.88,
  KRW: 0.099
} as const;

// Nepal education consultancy fee ranges (in NPR)
export const CONSULTANCY_FEE_RANGES = {
  BASIC: { min: 50000, max: 100000 },
  STANDARD: { min: 100000, max: 200000 },
  PREMIUM: { min: 200000, max: 400000 },
  VIP: { min: 400000, max: 800000 }
} as const;

// University application fees by country (in NPR equivalent)
export const APPLICATION_FEES_NPR = {
  USA: { min: 8000, max: 15000 },
  CANADA: { min: 6000, max: 12000 },
  AUSTRALIA: { min: 5000, max: 10000 },
  UK: { min: 7000, max: 14000 },
  GERMANY: { min: 3000, max: 8000 },
  JAPAN: { min: 4000, max: 9000 },
  KOREA: { min: 3500, max: 7000 },
  NEW_ZEALAND: { min: 4500, max: 9500 }
} as const;

export const EDUCATION_LEVELS = [
  'SEE', '+2/A Level', 'Bachelor', 'Master', 'PhD'
] as const;

export const INTAKE_SEASONS = [
  'Spring', 'Fall', 'Summer', 'Winter'
] as const;

export const LEAD_SOURCES = [
  'Facebook', 'Instagram', 'Website', 'Walk-in', 'Referral', 'WhatsApp',
  'Google Ads', 'YouTube', 'Education Fair', 'Partner School'
] as const;

export const ENGLISH_TESTS = [
  'IELTS', 'TOEFL', 'PTE', 'Duolingo', 'None'
] as const;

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