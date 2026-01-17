
import React from 'react';
import { 
  ArrowRight, 
  University, 
  AlertCircle, 
  CheckCircle 
} from 'lucide-react';
import { StudentProfile, EnglishTest } from '../types';

interface StudentDashboardProps {
  profile: StudentProfile | null;
  onStartCounseling: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ profile, onStartCounseling }) => {
  
  // Helper to calculate progress dynamically
  const calculateProgress = (p: StudentProfile | null) => {
    if (!p) return 10; // 10% for signing up
    
    let completedSteps = 0;
    const totalSteps = 6;

    // 1. Academic
    if (p.degree && p.passedYear && p.university) completedSteps++;
    
    // 2. English (Either not taken or scores filled)
    if (p.englishTest === EnglishTest.NONE || p.englishScoreOverall) completedSteps++;
    
    // 3. Gap (Either no gap or gap with explanation)
    if (!p.hasGap || (p.hasGap && p.gapExplanation)) completedSteps++;
    
    // 4. Financial
    if (p.familyIncome > 0 && p.paymentMethod) completedSteps++;
    
    // 5. Goals/Selection
    if (p.applications.length > 0) completedSteps++;
    
    // 6. Documents (Bonus for uploads)
    let docCount = 0;
    if (p.transcriptFile) docCount++;
    if (p.englishTestFile) docCount++;
    if (p.financialProofFile) docCount++;
    if (p.passportFile) docCount++;
    
    const baseProgress = (completedSteps / totalSteps) * 90; // Up to 90% based on steps
    const docProgress = (docCount / 4) * 10; // Up to 10% for docs
    
    return Math.round(baseProgress + docProgress + 10); // +10 initial
  };

  // Missing Documents Logic
  const getMissingDocuments = (p: StudentProfile | null) => {
      if (!p) return [];
      const missing = [];
      if (!p.passportFile) missing.push("Passport Copy");
      if (!p.transcriptFile) missing.push("Academic Transcript");
      if (!p.financialProofFile) missing.push("Financial Documents");
      if (p.englishTest !== EnglishTest.NONE && !p.englishTestFile) missing.push(`${p.englishTest} Scorecard`);
      return missing;
  };

  const progress = calculateProgress(profile);
  const missingDocs = getMissingDocuments(profile);

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
        <div className="bg-white p-8 rounded-2xl shadow-sm mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">My Application Dashboard</h2>
            <p className="text-gray-500 mb-6">Track your journey to studying abroad.</p>
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1 w-full">
                    <div className="flex justify-between items-end mb-2">
                    <h3 className="font-bold text-blue-900">Application Progress</h3>
                    <span className="text-2xl font-bold text-blue-600">{progress}%</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-3 mb-2">
                        <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="text-sm text-blue-700">
                    {progress < 100 ? 'Complete your profile to proceed to visa application.' : 'Profile Complete! Counselor is reviewing your data.'}
                    </p>
                </div>
                <button 
                onClick={onStartCounseling}
                className="whitespace-nowrap px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-md flex items-center gap-2"
                >
                {progress === 10 ? 'Start Counseling' : 'Update Profile'}
                <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Applications Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <University className="w-5 h-5 text-blue-500" />
                        Selected Universities
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
                        {profile?.applications.length || 0}
                    </span>
                </div>
                
                {profile && profile.applications.length > 0 ? (
                    <div className="space-y-3">
                        {profile.applications.map((app, i) => (
                            <div key={i} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                <div>
                                    <div className="font-semibold text-gray-900 text-sm">{app.universityName}</div>
                                    <div className="text-xs text-gray-500">{app.courseName}</div>
                                </div>
                                <span className="text-[10px] uppercase font-bold bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">
                                    {app.status}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        <p className="text-sm">No universities selected yet.</p>
                    </div>
                )}
            </div>

            {/* Missing Documents Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    Pending Actions
                </h3>
                
                {missingDocs.length > 0 ? (
                    <ul className="space-y-3">
                        {missingDocs.map((doc, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-gray-600 p-2 hover:bg-red-50 rounded-lg transition-colors">
                                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                Upload {doc}
                            </li>
                        ))}
                    </ul>
                ) : progress >= 100 ? (
                    <div className="text-center py-8 text-green-600 bg-green-50 rounded-lg">
                        <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm font-bold">All caught up!</p>
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400">
                        <p className="text-sm">Complete profile steps to see pending actions.</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};
