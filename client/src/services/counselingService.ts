import { apiRequest } from "@/lib/queryClient";

export interface StudentProfile {
  citizenship: string;
  degree: string;
  university: string;
  passedYear: string;
  englishTest: string;
  englishScoreOverall: string;
  englishScoreReading: string;
  englishScoreWriting: string;
  englishScoreListening: string;
  englishScoreSpeaking: string;
  hasGap: boolean;
  gapReason: string;
  gapReasonOther?: string;
  gapExplanation: string;
  familyIncome: number;
  paymentMethod: string;
  studyField: string;
  returnPlan: boolean;
  preferredCountries: string[];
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

export const counselingService = {
  async getCourseSuggestions(profile: StudentProfile): Promise<CourseSuggestion[]> {
    const res = await apiRequest('POST', '/api/counseling/suggestions', profile);
    return await res.json();
  },

  async transcribeAudio(audioBlob: Blob): Promise<string> {
    // Convert blob to base64
    const reader = new FileReader();
    const base64Promise = new Promise<string>((resolve, reject) => {
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          const base64 = reader.result.split(',')[1];
          resolve(base64);
        } else {
          reject(new Error('Failed to convert audio to base64'));
        }
      };
      reader.onerror = reject;
    });
    reader.readAsDataURL(audioBlob);

    const base64 = await base64Promise;
    const res = await apiRequest('POST', '/api/counseling/transcribe', {
      audio: base64,
      mimeType: audioBlob.type || 'audio/webm'
    });
    const data = await res.json();
    return data.transcription;
  },

  async chatWithCounselor(history: {role: 'user' | 'model', text: string}[], message: string): Promise<string> {
    const res = await apiRequest('POST', '/api/counseling/chat', { history, message });
    const data = await res.json();
    return data.response;
  },

  async saveProfile(studentId: string, profile: StudentProfile): Promise<any> {
    const res = await apiRequest('POST', `/api/counseling/save-profile/${studentId}`, profile);
    return await res.json();
  },

  async getProfile(studentId: string): Promise<StudentProfile> {
    const res = await apiRequest('GET', `/api/counseling/profile/${studentId}`);
    return await res.json();
  }
};

