import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY environment variable not set. Counselling features may not work.");
}

const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;
const MODEL_NAME = 'gemini-2.5-flash';

// Helper to encode file to Base64
const fileToGenerativePart = async (file: Blob | Buffer, mimeType: string) => {
  const base64 = Buffer.from(file).toString('base64');
  return {
    inlineData: { data: base64, mimeType },
  };
};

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

export const getCourseSuggestions = async (profile: StudentProfile): Promise<CourseSuggestion[]> => {
  if (!ai) {
    throw new Error("Gemini API not configured. Please set GEMINI_API_KEY environment variable.");
  }

  const englishStatus = profile.englishTest === 'Not taken yet' 
    ? "English Test NOT taken yet (Assume condition entry needed)" 
    : `${profile.englishTest} Overall: ${profile.englishScoreOverall} (R:${profile.englishScoreReading}, W:${profile.englishScoreWriting}, L:${profile.englishScoreListening}, S:${profile.englishScoreSpeaking})`;

  const gapDetail = profile.gapReason === 'Other' && profile.gapReasonOther 
    ? `Other: ${profile.gapReasonOther}` 
    : profile.gapReason;

  const countryList = profile.preferredCountries.length > 0 ? profile.preferredCountries.join(", ") : "Australia";

  const isNepalDest = profile.preferredCountries.includes('Nepal');
  const isInternational = profile.citizenship !== 'Nepal';

  const prompt = `
    Act as a senior education counselor.
    The student is a citizen of: ${profile.citizenship}.
    They want to study in: ${countryList}.
    
    Analyze the following student profile and suggest 3 specific university courses.
    
    CRITICAL: You must evaluate "Visa Risk" and "Academic Progression" strictly.
    
    Student Profile:
    - Current Education: ${profile.degree}
    - University/Board: ${profile.university}
    - Passed Year: ${profile.passedYear}
    - English Proficiency: ${englishStatus}
    - Family Income: ${profile.familyIncome} (NPR Equivalent)
    - Interest: ${profile.studyField}
    - Budget/Payment: ${profile.paymentMethod}
    - Gap Year: ${profile.hasGap ? 'Yes' : 'No'} (${gapDetail} - ${profile.gapExplanation})

    Instructions:
    ${isNepalDest ? `
      **SPECIAL INSTRUCTION: STUDY IN NEPAL**
      The student is considering studying in Nepal.
      1. Suggest top Nepali universities (Tribhuvan University, Kathmandu University, Pokhara University).
      2. Focus on fields like Medicine (MBBS), Engineering, Buddhism, Development Studies, or Forestry.
      3. For "Visa Risk", evaluate the ease of getting a Student Visa for Nepal based on their citizenship (${profile.citizenship}).
      4. Highlight "Affordability" and "Cultural Immersion" in the reasoning.
    ` : `
      1. **Check English Requirement**: If they have low scores (e.g. IELTS < 6.0 for Bachelor, < 6.5 for Master), do NOT suggest Tier 1 universities. Suggest TAFE or pathways.
      2. **Academic Progression**: Ensure the course relates to their previous background. If switching fields (e.g. Management to IT), mark Visa Risk as 'High' or 'Medium'.
      3. **Regional Strategy**: Prioritize regional areas (e.g., Perth, Adelaide for Australia) if budget is tight or PR is a goal.
    `}
    
    4. **SOP Assistance**: Provide 2-3 bullet points they MUST mention in their Statement of Purpose (SOP) to justify this specific course choice.

    Return the response in strictly JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              universityName: { type: Type.STRING },
              courseName: { type: Type.STRING },
              location: { type: Type.STRING },
              isRegional: { type: Type.BOOLEAN },
              tuitionFee: { type: Type.STRING, description: "Estimated annual fee in destination currency" },
              prPathwayRating: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
              visaRisk: { type: Type.STRING, enum: ["Low", "Medium", "High"], description: "Risk of visa rejection based on GTE/GS criteria" },
              sopTalkingPoints: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING }, 
                description: "Key points the student must argue in their SOP for this course" 
              },
              reason: { type: Type.STRING, description: "Why this fits the student profile" },
            },
            required: ["universityName", "courseName", "location", "isRegional", "tuitionFee", "prPathwayRating", "visaRisk", "sopTalkingPoints", "reason"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as CourseSuggestion[];
  } catch (error) {
    console.error("Error fetching course suggestions:", error);
    throw error;
  }
};

export const transcribeAndAnalyzeAudio = async (audioBuffer: Buffer, mimeType: string = 'audio/webm'): Promise<string> => {
  if (!ai) {
    throw new Error("Gemini API not configured. Please set GEMINI_API_KEY environment variable.");
  }

  try {
    const audioPart = await fileToGenerativePart(audioBuffer, mimeType);
    
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          audioPart,
          { text: "Transcribe this audio recording (it may contain Nepali and English mix). Then, in a new paragraph, assess if this explanation for a study gap is valid for an Australian GTE assessment." }
        ]
      }
    });

    return response.text || "Could not transcribe audio.";
  } catch (error) {
    console.error("Error processing audio:", error);
    throw new Error("Error processing audio. Please try again or type your explanation.");
  }
};

export const chatWithCounselor = async (history: {role: 'user' | 'model', text: string}[], message: string): Promise<string> => {
  if (!ai) {
    throw new Error("Gemini API not configured. Please set GEMINI_API_KEY environment variable.");
  }

  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      })),
      config: {
        systemInstruction: `You are 'Sathi', a friendly AI education counselor for CMST (Consultancy Management System). 
        You help students plan their studies.
        
        Key Knowledge Base:
        1. Currency is NPR (Rupees).
        2. English Tests: IELTS and PTE are king for outbound students.
        3. Gap rules: >1 year needs strong work evidence.
        4. "Inbound Students": If a student wants to study IN Nepal, highlight cheap tuition, good medical (MBBS) programs, and rich culture.
        
        Keep answers concise.`
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm having trouble connecting right now.";
  } catch (error) {
    console.error("Chat error:", error);
    throw new Error("Sorry, I am temporarily unavailable.");
  }
};

