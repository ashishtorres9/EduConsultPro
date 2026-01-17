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
  citizenship: string;
  degree: DegreeLevel | '';
  university: string;
  passedYear: string;
  transcriptFile: File | null;
  englishTest: EnglishTest;
  englishScoreOverall: string;
  englishScoreReading: string;
  englishScoreWriting: string;
  englishScoreListening: string;
  englishScoreSpeaking: string;
  hasGap: boolean;
  gapReason: GapReason | '';
  gapReasonOther?: string;
  gapExplanation: string;
  gapAudioBlob: Blob | null;
  familyIncome: number;
  paymentMethod: PaymentMethod | '';
  financialProofFile: File | null;
  studyField: string;
  returnPlan: boolean;
  preferredCountries: string[];
  applications: Application[];
  passportFile: File | null;
  englishTestFile: File | null;
}

export interface CourseSuggestion {
  universityName: string;
  courseName: string;
  location: string;
  isRegional: boolean;
  tuitionFee: string;
  prPathwayRating: 'High' | 'Medium' | 'Low';
  visaRisk: 'Low' | 'Medium' | 'High';
  sopTalkingPoints: string[];
  reason: string;
}

