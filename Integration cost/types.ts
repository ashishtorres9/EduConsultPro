
export enum DegreeLevel {
  PLUS_TWO = '+2 (High School)',
  BACHELORS = 'Bachelor\'s',
  MASTERS = 'Master\'s',
}

export enum GapReason {
  WORK = 'Work Experience',
  HEALTH = 'Health Issues',
  FAMILY = 'Family Problems',
  PREPARATION = 'Test Preparation',
  OTHER = 'Other',
}

export enum PaymentMethod {
  SELF = 'Self Funding',
  FAMILY = 'Family Sponsorship',
  LOAN = 'Education Loan',
  SCHOLARSHIP = 'Scholarship',
}

export enum EnglishTest {
  IELTS = 'IELTS',
  PTE = 'PTE',
  TOEFL = 'TOEFL',
  NONE = 'Not taken yet'
}

export interface Application {
  id: string;
  universityName: string;
  courseName: string;
  country: string;
  tuitionFee: string;
  status: 'Draft' | 'Submitted' | 'Offer Received' | 'Visa Applied';
}

export interface StudentProfile {
  // Personal / Demographics
  citizenship: string; // NEW: To identify International vs Domestic students

  // Academic
  degree: DegreeLevel | '';
  university: string;
  passedYear: string;
  transcriptFile: File | null;
  
  // English Proficiency (CRITICAL for Nepal)
  englishTest: EnglishTest;
  englishScoreOverall: string;
  englishScoreReading: string;
  englishScoreWriting: string;
  englishScoreListening: string;
  englishScoreSpeaking: string;

  // Gap
  hasGap: boolean;
  gapReason: GapReason | '';
  gapReasonOther?: string; // New field for custom "Other" reason
  gapExplanation: string; // Text transcript or typed text
  gapAudioBlob: Blob | null; // For record

  // Financial
  familyIncome: number; // In NPR
  paymentMethod: PaymentMethod | '';
  financialProofFile: File | null;

  // Goals
  studyField: string;
  returnPlan: boolean;
  preferredCountries: string[]; // Changed from single string to array

  // Course Selection (Multi-select)
  applications: Application[];
  
  // Documents
  passportFile: File | null;
  englishTestFile: File | null;
}

export interface CourseSuggestion {
  universityName: string;
  courseName: string;
  location: string;
  isRegional: boolean;
  tuitionFee: string; // Formatted string
  prPathwayRating: 'High' | 'Medium' | 'Low';
  visaRisk: 'Low' | 'Medium' | 'High'; // New field
  sopTalkingPoints: string[]; // New field
  reason: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

// --- NEW TYPES FOR SAAS PLATFORM ---

export type UserRole = 'student' | 'counselor' | 'admin';

export interface ApplicationStats {
  totalStudents: number;
  visaSuccessRate: number;
  activeApplications: number;
  monthlyRevenue: number;
}

export interface StudentApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  preferredCountries: string[];
  academicLevel: string;
  status: string; // e.g. "Initial Inquiry", "Visa Application"
  progress: number; // 0-100
  visaRisk: 'Low' | 'Medium' | 'High';
  lastActivity: string;
  assignedCounselor?: string;
  profileData?: Partial<StudentProfile>; // Mock data for detail view
}
