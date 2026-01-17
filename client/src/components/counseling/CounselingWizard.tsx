import React, { useState, useMemo } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  GraduationCap, 
  Clock, 
  DollarSign, 
  Target, 
  CheckCircle, 
  UploadCloud,
  FileText,
  AlertCircle,
  Lightbulb,
  ShieldAlert,
  ArrowLeftRight,
  X,
  CheckSquare,
  Square,
  Wallet,
  Users,
  Landmark,
  Globe,
  BookOpen,
  Search,
  Building,
  Award,
  HelpCircle,
  MessageCircle,
  Plus,
  Trash2,
  Loader2,
  RefreshCw,
  MapPin,
  Flag
} from 'lucide-react';
import { StudentProfile, DegreeLevel, GapReason, PaymentMethod, CourseSuggestion, EnglishTest, Application } from '@/types/counseling';
import { counselingService } from '@/services/counselingService';
import { VoiceRecorder } from './VoiceRecorder';

// --- EXTENDED REAL-WORLD UNIVERSITY DATABASE (Mocked from Open Source Data) ---
const MOCK_UNIVERSITIES = [
  // NEPAL (New Inbound Market)
  { id: 'np-1', name: 'Tribhuvan University', country: 'Nepal', city: 'Kathmandu', courses: ['MBBS', 'B.E. Civil Engineering', 'Master in International Relations', 'BSc. Forestry'] },
  { id: 'np-2', name: 'Kathmandu University', country: 'Nepal', city: 'Dhulikhel', courses: ['Bachelor in Development Studies', 'B.E. Computer Engineering', 'MD/MS (Medical)', 'Bachelor in Buddhist Studies'] },
  { id: 'np-3', name: 'Pokhara University', country: 'Nepal', city: 'Pokhara', courses: ['BBA', 'Bachelor in Hotel Management', 'Master of Computer Engineering'] },

  // AUSTRALIA
  { id: 'au-1', name: 'The University of Sydney', country: 'Australia', city: 'Sydney', courses: ['Bachelor of Advanced Computing', 'Master of Data Science', 'Bachelor of Commerce', 'Master of Professional Accounting'] },
  { id: 'au-2', name: 'University of New South Wales (UNSW)', country: 'Australia', city: 'Sydney', courses: ['Bachelor of Engineering (Honours)', 'Master of IT', 'MBA'] },
  { id: 'au-3', name: 'Torrens University', country: 'Australia', city: 'Adelaide/Sydney', courses: ['Bachelor of Nursing', 'Master of Public Health', 'MBA (Global)', 'Bachelor of Design'] },
  { id: 'au-4', name: 'Edith Cowan University (ECU)', country: 'Australia', city: 'Perth', courses: ['Master of Cyber Security', 'Bachelor of Aviation', 'Bachelor of Science (Nursing)'] },
  { id: 'au-5', name: 'Macquarie University', country: 'Australia', city: 'Sydney', courses: ['Master of Management', 'Bachelor of Cyber Security', 'Master of Banking and Finance'] },
  { id: 'au-6', name: 'University of Technology Sydney (UTS)', country: 'Australia', city: 'Sydney', courses: ['Master of Interaction Design', 'Bachelor of Nursing', 'Master of Engineering'] },
  { id: 'au-7', name: 'Southern Cross University', country: 'Australia', city: 'Gold Coast', courses: ['Bachelor of IT', 'Master of Social Work', 'Bachelor of Business'] },
  
  // CANADA
  { id: 'ca-1', name: 'University of Toronto', country: 'Canada', city: 'Toronto', courses: ['BSc Computer Science', 'MBA', 'Master of Applied Computing'] },
  { id: 'ca-2', name: 'Seneca Polytechnic', country: 'Canada', city: 'Toronto', courses: ['Diploma in Computer Programming', 'Graduate Certificate in Project Management', 'Diploma in Practical Nursing'] },
  { id: 'ca-3', name: 'Humber College', country: 'Canada', city: 'Toronto', courses: ['Global Business Management', 'Cloud Computing', 'Early Childhood Education'] },
  { id: 'ca-4', name: 'Yorkville University', country: 'Canada', city: 'Vancouver/Toronto', courses: ['Bachelor of Business Administration (BBA)', 'Bachelor of Interior Design'] },
  { id: 'ca-5', name: 'University of British Columbia (UBC)', country: 'Canada', city: 'Vancouver', courses: ['Master of Data Science', 'Bachelor of Commerce'] },
  { id: 'ca-6', name: 'Conestoga College', country: 'Canada', city: 'Kitchener', courses: ['Web Development', 'Applied Network Infrastructure', 'Health Care Administration'] },

  // UK
  { id: 'uk-1', name: 'University of West London', country: 'UK', city: 'London', courses: ['MSc Cyber Security', 'BSc Computer Science', 'MBA'] },
  { id: 'uk-2', name: 'Coventry University', country: 'UK', city: 'Coventry', courses: ['BA (Hons) Business Management', 'MSc Automotive Engineering', 'MSc Data Science'] },
  { id: 'uk-3', name: 'University of Hertfordshire', country: 'UK', city: 'Hatfield', courses: ['MSc Artificial Intelligence', 'BSc Nursing', 'MSc International Business'] },
  { id: 'uk-4', name: 'Leeds Beckett University', country: 'UK', city: 'Leeds', courses: ['MSc Supply Chain Management', 'BSc Civil Engineering'] },

  // USA
  { id: 'us-1', name: 'Webster University', country: 'USA', city: 'St. Louis', courses: ['MBA', 'MS Cybersecurity', 'BS Computer Science'] },
  { id: 'us-2', name: 'Monroe College', country: 'USA', city: 'New York', courses: ['BBA', 'MS Computer Science', 'Master of Public Health'] },
  { id: 'us-3', name: 'University of North Texas', country: 'USA', city: 'Denton', courses: ['MS Data Engineering', 'BS Information Science'] },
];

const INITIAL_PROFILE: StudentProfile = {
  citizenship: 'Nepal',
  degree: '',
  university: '',
  passedYear: '',
  transcriptFile: null,
  englishTest: EnglishTest.NONE,
  englishScoreOverall: '',
  englishScoreReading: '',
  englishScoreWriting: '',
  englishScoreListening: '',
  englishScoreSpeaking: '',
  hasGap: false,
  gapReason: '',
  gapReasonOther: '',
  gapExplanation: '',
  gapAudioBlob: null,
  familyIncome: 0,
  paymentMethod: '',
  financialProofFile: null,
  studyField: '',
  returnPlan: true,
  preferredCountries: [],
  applications: [],
  passportFile: null,
  englishTestFile: null,
};

const STEPS = [
  { id: 1, title: 'Academic', icon: GraduationCap },
  { id: 2, title: 'Gap Check', icon: Clock },
  { id: 3, title: 'Financial', icon: DollarSign },
  { id: 4, title: 'Goals', icon: Target },
  { id: 5, title: 'Selection', icon: Building },
  { id: 6, title: 'Documents', icon: UploadCloud },
];

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: CourseSuggestion[];
  onSelect: (course: CourseSuggestion) => void;
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ isOpen, onClose, courses, onSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-gray-800">Compare Universities</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.length === 0 && (
                    <div className="col-span-3 text-center py-20">
                        <p className="text-gray-400">Select courses to compare</p>
                    </div>
                )}
                
                {courses.map((course, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col relative hover:shadow-lg transition-shadow">
                        <div className="mb-6">
                            <h4 className="font-bold text-xl text-gray-900 mb-1 line-clamp-2">{course.universityName}</h4>
                            <p className="text-blue-600 font-medium text-sm line-clamp-2">{course.courseName}</p>
                        </div>
                        
                        <div className="space-y-4 flex-1 mb-6">
                             <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                 <span className="text-gray-500 text-sm">Location</span>
                                 <span className="font-semibold text-sm text-gray-900">{course.location}</span>
                             </div>
                             <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                 <span className="text-gray-500 text-sm">Tuition Fee</span>
                                 <span className="font-semibold text-sm text-gray-900">{course.tuitionFee}</span>
                             </div>
                             <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                 <span className="text-gray-500 text-sm">Visa Risk</span>
                                 <span className={`font-bold text-xs px-2 py-1 rounded-full ${
                                     course.visaRisk === 'Low' ? 'bg-green-100 text-green-700' : 
                                     course.visaRisk === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                                     'bg-red-100 text-red-700'
                                 }`}>
                                     {course.visaRisk}
                                 </span>
                             </div>
                             <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                 <span className="text-gray-500 text-sm">PR Pathway</span>
                                 <span className="font-semibold text-sm text-gray-900">{course.prPathwayRating}</span>
                             </div>
                             
                             <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-50 mt-2">
                                <p className="text-xs text-gray-600 italic line-clamp-3">"{course.reason}"</p>
                             </div>
                        </div>

                        <button 
                            onClick={() => onSelect(course)}
                            className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200"
                        >
                            Choose This Course
                        </button>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

interface CounselingWizardProps {
  onComplete: (profile: StudentProfile) => void;
  initialProfile?: Partial<StudentProfile> | null;
}

export const CounselingWizard: React.FC<CounselingWizardProps> = ({ onComplete, initialProfile }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [profile, setProfile] = useState<StudentProfile>({ ...INITIAL_PROFILE, ...initialProfile });
  const [suggestions, setSuggestions] = useState<CourseSuggestion[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [isProcessingAudio, setIsProcessingAudio] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  // State to track the profile context used for the last AI fetch
  const [lastFetchedContext, setLastFetchedContext] = useState<string>('');
  
  // Selection State
  const [selectionMode, setSelectionMode] = useState<'ai' | 'search'>('ai');
  const [universitySearch, setUniversitySearch] = useState('');
  const [selectedDbUni, setSelectedDbUni] = useState<typeof MOCK_UNIVERSITIES[0] | null>(null);
  const [showCourseSelectDialog, setShowCourseSelectDialog] = useState(false);
  
  // Manual selection temp state
  const [manualSelection, setManualSelection] = useState({
      course: '',
      cost: ''
  });

  // Comparison State
  const [coursesToCompare, setCoursesToCompare] = useState<CourseSuggestion[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  // --- Helpers ---

  // Generates a signature of critical fields that affect AI recommendations
  const getProfileContextHash = (p: StudentProfile) => {
    return JSON.stringify({
      citizenship: p.citizenship,
      degree: p.degree,
      english: p.englishScoreOverall,
      gap: p.hasGap,
      income: p.familyIncome,
      field: p.studyField,
      countries: p.preferredCountries,
      payment: p.paymentMethod,
      gapReason: p.gapReason
    });
  };

  // --- Handlers ---

  const handleNext = async () => {
    if (currentStep === 4) {
      // Transitioning to Selection Step
      const currentContext = getProfileContextHash(profile);
      
      // Fetch if: 
      // 1. We have no suggestions OR
      // 2. We are in AI mode AND the profile data has changed since last fetch
      if (selectionMode === 'ai') {
        if (suggestions.length === 0 || currentContext !== lastFetchedContext) {
           await fetchSuggestions(currentContext);
        }
      }
    }
    
    if (currentStep < STEPS.length) {
      setCurrentStep(curr => curr + 1);
    } else {
      handleComplete();
    }
  };

  const fetchSuggestions = async (contextHash?: string) => {
    setIsLoadingSuggestions(true);
    // Clear previous comparison to avoid stale data logic
    setCoursesToCompare([]); 
    
    try {
      const results = await counselingService.getCourseSuggestions(profile);
      setSuggestions(results);
      if (contextHash) {
        setLastFetchedContext(contextHash);
      }
    } catch (error) {
      console.error("Failed to fetch suggestions", error);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  const handleManualRegenerate = () => {
    const currentContext = getProfileContextHash(profile);
    fetchSuggestions(currentContext);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(curr => curr - 1);
  };

  const handleComplete = () => {
    setIsComplete(true);
  };

  const handleFileChange = (field: keyof StudentProfile, file: File | null) => {
    setProfile(prev => ({ ...prev, [field]: file }));
  };

  const handleAudioComplete = async (blob: Blob) => {
    setProfile(prev => ({ ...prev, gapAudioBlob: blob }));
    setIsProcessingAudio(true);
    try {
      const transcript = await counselingService.transcribeAudio(blob);
      setProfile(prev => ({ ...prev, gapExplanation: transcript }));
    } catch (error) {
      console.error("Failed to transcribe audio", error);
      setProfile(prev => ({ ...prev, gapExplanation: "Failed to transcribe audio. Please type your explanation." }));
    } finally {
      setIsProcessingAudio(false);
    }
  };

  const toggleComparison = (course: CourseSuggestion, e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (coursesToCompare.includes(course)) {
        setCoursesToCompare(prev => prev.filter(c => c !== course));
    } else {
        if (coursesToCompare.length >= 3) {
            alert("You can compare up to 3 courses at a time.");
            return;
        }
        setCoursesToCompare(prev => [...prev, course]);
    }
  };

  const addApplication = (app: Application) => {
      // Avoid duplicates
      if (profile.applications.some(a => a.universityName === app.universityName && a.courseName === app.courseName)) {
          alert("You have already added this course.");
          return;
      }
      setProfile(prev => ({
          ...prev,
          applications: [...prev.applications, app]
      }));
  };

  const removeApplication = (id: string) => {
      setProfile(prev => ({
          ...prev,
          applications: prev.applications.filter(a => a.id !== id)
      }));
  };

  const formatNPR = (val: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR', maximumFractionDigits: 0 }).format(val);
  };

  const toggleCountry = (country: string) => {
      setProfile(prev => {
          const current = prev.preferredCountries;
          if (current.includes(country)) {
              return { ...prev, preferredCountries: current.filter(c => c !== country) };
          } else {
              return { ...prev, preferredCountries: [...current, country] };
          }
      });
  };

  // Filter universities based on search
  const filteredUniversities = useMemo(() => {
    if (!universitySearch) return [];
    return MOCK_UNIVERSITIES.filter(u => 
        u.name.toLowerCase().includes(universitySearch.toLowerCase()) || 
        u.country.toLowerCase().includes(universitySearch.toLowerCase())
    );
  }, [universitySearch]);

  const isInternationalStudent = profile.citizenship !== 'Nepal';

  if (isComplete) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl text-center animate-fadeIn">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Counseling Complete!</h2>
        <p className="text-gray-600 mb-8 text-lg">
          We have saved your profile. You have shortlisted <strong>{profile.applications.length} universities</strong> for your application.
        </p>
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 inline-block text-left w-full shadow-inner mb-6">
            <h3 className="font-semibold text-blue-800 mb-2">Summary:</h3>
            <ul className="space-y-3">
                {profile.applications.map((app, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-blue-900">
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                        <span><strong>{app.universityName}</strong> ({app.country}) - {app.courseName}</span>
                    </li>
                ))}
                {profile.applications.length === 0 && <li className="text-sm text-gray-500 italic">No universities selected yet.</li>}
            </ul>
        </div>
        <button 
            onClick={() => onComplete(profile)} 
            className="px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
        >
            Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[700px] flex flex-col relative">
      {/* Comparison Modal Overlay */}
      <ComparisonModal 
        isOpen={showComparisonModal} 
        onClose={() => setShowComparisonModal(false)}
        courses={coursesToCompare}
        onSelect={(c) => {
             addApplication({
                 id: Date.now().toString(),
                 universityName: c.universityName,
                 courseName: c.courseName,
                 country: "Australia", // Default to Australia if AI didn't specify, but usually it comes from suggestions
                 tuitionFee: c.tuitionFee,
                 status: 'Draft'
             });
             setCoursesToCompare([]);
             setShowComparisonModal(false);
        }}
      />

      {/* Course Selection Dialog for Search Mode */}
      {showCourseSelectDialog && selectedDbUni && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-800">Select Course</h3>
                <p className="text-sm text-gray-500">{selectedDbUni.name}</p>
              </div>
              <button 
                onClick={() => {
                  setShowCourseSelectDialog(false);
                  setSelectedDbUni(null);
                }} 
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto">
              <div className="space-y-2">
                {selectedDbUni.courses && selectedDbUni.courses.map((course: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => {
                      addApplication({
                        id: Date.now().toString() + idx,
                        universityName: selectedDbUni.name,
                        courseName: course,
                        country: selectedDbUni.country,
                        tuitionFee: 'Contact for pricing',
                        status: 'Draft'
                      });
                      setShowCourseSelectDialog(false);
                      setSelectedDbUni(null);
                      setUniversitySearch('');
                    }}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="font-medium text-gray-900">{course}</div>
                    <div className="text-xs text-gray-500 mt-1">{selectedDbUni.country} • {selectedDbUni.city}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progress Header */}
      <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
        {/* Contact Consultant Button */}
        <button className="absolute top-6 right-6 z-20 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors border border-white/20">
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Contact Consultant</span>
        </button>

        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>

        <div className="flex flex-col mb-8 relative z-10">
            <h1 className="text-2xl font-bold">Counseling Session</h1>
            <p className="text-slate-400 text-sm">
                {isInternationalStudent ? 'Plan Your Studies in Nepal & Abroad' : 'Tell Us About Your Goals'}
            </p>
        </div>
        
        {/* Progress Bar */}
        <div className="relative mx-2">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-700 -translate-y-1/2 rounded-full"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-blue-500 -translate-y-1/2 rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          ></div>
          <div className="relative flex justify-between">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = step.id <= currentStep;
              return (
                <div key={step.id} className="flex flex-col items-center group cursor-default">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 z-10 border-4 shadow-lg
                    ${isActive ? 'bg-blue-500 border-slate-900 text-white scale-110' : 'bg-slate-800 border-slate-900 text-slate-500'}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-xs mt-3 font-medium transition-all duration-300 hidden md:block ${isActive ? 'text-blue-400 translate-y-0 opacity-100' : 'text-slate-600 -translate-y-1 opacity-50'}`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto bg-gray-50/50">
        
        {/* STEP 1: Academic */}
        {currentStep === 1 && (
          <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Academic Background</h2>
              <p className="text-gray-500 text-sm">Let's start with your citizenship and most recent qualification.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Citizenship Selector */}
                <div className="md:col-span-2">
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Citizenship / Nationality</label>
                   <div className="relative">
                      <Flag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <select 
                         className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 transition-all hover:bg-white"
                         value={profile.citizenship}
                         onChange={(e) => setProfile({...profile, citizenship: e.target.value})}
                      >
                         <option value="Nepal">Nepal</option>
                         <option value="India">India</option>
                         <option value="Bangladesh">Bangladesh</option>
                         <option value="Sri Lanka">Sri Lanka</option>
                         <option value="China">China</option>
                         <option value="USA">USA</option>
                         <option value="UK">UK</option>
                         <option value="Other">Other</option>
                      </select>
                   </div>
                   {isInternationalStudent && (
                      <div className="mt-2 text-xs text-blue-600 font-medium bg-blue-50 p-2 rounded-lg inline-block">
                         👋 Welcome! Explore study opportunities in Nepal or other countries.
                      </div>
                   )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Highest Qualification</label>
                  <select 
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 transition-all hover:bg-white"
                    value={profile.degree}
                    onChange={(e) => setProfile({...profile, degree: e.target.value as DegreeLevel})}
                  >
                    <option value="">Select Degree</option>
                    {Object.values(DegreeLevel).map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Passed Year</label>
                  <input 
                    type="number" 
                    placeholder="YYYY"
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 transition-all hover:bg-white"
                    value={profile.passedYear}
                    onChange={(e) => setProfile({...profile, passedYear: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">University / Board Name</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="text" 
                      placeholder="e.g. Tribhuvan University, NEB"
                      className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 transition-all hover:bg-white"
                      value={profile.university}
                      onChange={(e) => setProfile({...profile, university: e.target.value})}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Academic Transcript (Optional)</label>
                    <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl bg-gray-50">
                        <input 
                            type="file" 
                            id="transcript-upload" 
                            className="hidden"
                            onChange={(e) => handleFileChange('transcriptFile', e.target.files?.[0] || null)}
                        />
                        <label 
                            htmlFor="transcript-upload"
                            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg cursor-pointer hover:bg-gray-100"
                        >
                            Choose File
                        </label>
                        <span className="text-sm text-gray-500">
                            {profile.transcriptFile ? profile.transcriptFile.name : 'No file chosen (PDF/PNG)'}
                        </span>
                    </div>
                </div>
              </div>
            </div>

            {/* English Proficiency */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-gray-800">English Proficiency</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Test Type</label>
                    <div className="flex flex-wrap gap-3">
                       {[EnglishTest.IELTS, EnglishTest.PTE, EnglishTest.TOEFL, EnglishTest.NONE].map(t => (
                         <button 
                            key={t}
                            onClick={() => setProfile({...profile, englishTest: t})}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all transform hover:-translate-y-0.5 ${
                                profile.englishTest === t 
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-200 ring-2 ring-offset-2 ring-blue-600' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                         >
                           {t === EnglishTest.NONE ? 'Not Taken' : t}
                         </button>
                       ))}
                    </div>
                  </div>

                  {profile.englishTest !== EnglishTest.NONE && (
                    <div className="animate-fadeIn p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                      <div className="mb-4">
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Overall Score</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 6.5"
                          className="w-full max-w-[120px] p-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-center font-bold text-blue-900 bg-white"
                          value={profile.englishScoreOverall}
                          onChange={(e) => setProfile({...profile, englishScoreOverall: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                         {['Reading', 'Writing', 'Listening', 'Speaking'].map(field => (
                            <div key={field} className="text-center">
                              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">{field.slice(0,1)}</label>
                              <input 
                                type="text" 
                                className="w-full p-2 text-sm border border-gray-200 rounded-lg text-center focus:ring-1 focus:ring-blue-500 bg-white"
                                placeholder="-"
                                // @ts-ignore
                                value={profile[`englishScore${field}`]}
                                // @ts-ignore
                                onChange={(e) => setProfile({...profile, [`englishScore${field}`]: e.target.value})}
                              />
                            </div>
                         ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
          </div>
        )}

        {/* STEP 2: Gap */}
        {currentStep === 2 && (
          <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Study Gap</h2>
              <p className="text-gray-500 text-sm">Gaps longer than 6 months require valid explanation.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <h3 className="text-lg font-medium text-gray-800 mb-6">Was there a gap of 6+ months after your last degree?</h3>
                <div className="flex justify-center gap-4">
                    <button 
                        onClick={() => setProfile({...profile, hasGap: true})}
                        className={`w-32 py-4 rounded-xl border-2 font-semibold transition-all ${
                            profile.hasGap 
                            ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md' 
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                        }`}
                    >
                        Yes
                    </button>
                    <button 
                        onClick={() => setProfile({...profile, hasGap: false})}
                        className={`w-32 py-4 rounded-xl border-2 font-semibold transition-all ${
                            !profile.hasGap 
                            ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md' 
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                        }`}
                    >
                        No
                    </button>
                </div>
            </div>

            {profile.hasGap && (
                <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-sm animate-fadeIn space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Reason for Gap</label>
                        <select 
                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500"
                            value={profile.gapReason}
                            onChange={(e) => setProfile({...profile, gapReason: e.target.value as GapReason})}
                        >
                            <option value="">Select Reason</option>
                            {Object.values(GapReason).map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>

                    {profile.gapReason === GapReason.OTHER && (
                        <div className="animate-fadeIn">
                             <label className="block text-sm font-semibold text-gray-700 mb-2">Specify Reason</label>
                             <input 
                                type="text"
                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. Volunteer Work, Traveling"
                                value={profile.gapReasonOther || ''}
                                onChange={(e) => setProfile({...profile, gapReasonOther: e.target.value})}
                             />
                        </div>
                    )}

                    <div>
                        <div className="flex justify-between items-center mb-2">
                             <label className="block text-sm font-semibold text-gray-700">Explanation</label>
                             <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded flex items-center gap-1">
                                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                                AI Transcribe Supported
                             </span>
                        </div>
                        <div className="mb-4">
                            <VoiceRecorder onRecordingComplete={handleAudioComplete} isProcessing={isProcessingAudio} />
                        </div>
                        <textarea 
                            className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 h-32 text-sm leading-relaxed"
                            placeholder="Type your explanation or use the microphone to speak in Nepali/English mix..."
                            value={profile.gapExplanation}
                            onChange={(e) => setProfile({...profile, gapExplanation: e.target.value})}
                        />
                    </div>
                </div>
            )}
          </div>
        )}

        {/* STEP 3: Financial */}
        {currentStep === 3 && (
          <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Financial Capacity</h2>
              <p className="text-gray-500 text-sm">Valid financial proof is critical for visa success.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Family Income (NPR Equivalent)</label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium pointer-events-none">Rs.</span>
                        <input 
                            type="number" 
                            className="w-full pl-12 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 text-lg font-medium"
                            value={profile.familyIncome || ''}
                            onChange={(e) => setProfile({...profile, familyIncome: parseInt(e.target.value) || 0})}
                        />
                    </div>
                    {profile.familyIncome > 0 && (
                        <p className="text-sm text-green-600 mt-2 text-right font-medium bg-green-50 inline-block px-2 py-1 rounded float-right">
                           {formatNPR(profile.familyIncome)}
                        </p>
                    )}
                </div>

                <div className="clear-both pt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">How will you pay tuition?</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { type: PaymentMethod.SELF, icon: Wallet, label: 'Self' },
                            { type: PaymentMethod.FAMILY, icon: Users, label: 'Family' },
                            { type: PaymentMethod.LOAN, icon: Landmark, label: 'Loan' },
                            { type: PaymentMethod.SCHOLARSHIP, icon: Award, label: 'Scholarship' }
                        ].map(({ type, icon: Icon, label }) => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setProfile({...profile, paymentMethod: type})}
                                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
                                    profile.paymentMethod === type 
                                    ? 'border-blue-500 bg-blue-50/50 text-blue-700 shadow-md' 
                                    : 'border-gray-100 bg-white text-gray-500 hover:border-blue-200 hover:bg-gray-50'
                                }`}
                            >
                                <Icon className={`w-6 h-6 mb-2 ${profile.paymentMethod === type ? 'text-blue-500' : 'text-gray-400'}`} />
                                <span className="font-semibold text-sm">{label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Financial Proof (Optional)</label>
                    <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors">
                        <UploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Drag and drop or <span className="text-blue-600 cursor-pointer">browse</span> to upload Bank Statement</p>
                        <input 
                            type="file" 
                            className="hidden"
                            id="financial-upload"
                            onChange={(e) => handleFileChange('financialProofFile', e.target.files?.[0] || null)}
                        />
                        <label htmlFor="financial-upload" className="absolute inset-0 cursor-pointer"></label>
                        {profile.financialProofFile && (
                             <div className="mt-2 text-sm text-green-600 font-medium bg-green-50 inline-block px-3 py-1 rounded-full relative z-10">
                                {profile.financialProofFile.name}
                             </div>
                        )}
                    </div>
                </div>
            </div>
          </div>
        )}

        {/* STEP 4: Goals */}
        {currentStep === 4 && (
          <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
             <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Study Goals & Preferences</h2>
              <p className="text-gray-500 text-sm">Tell us about your aspirations.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
                <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                        <BookOpen className="w-4 h-4 text-blue-500" />
                        What do you want to study?
                    </label>
                    <select 
                        className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500"
                        value={profile.studyField}
                        onChange={(e) => setProfile({...profile, studyField: e.target.value})}
                    >
                        <option value="">Select Field</option>
                        <option value="Information Technology (IT)">Information Technology (IT)</option>
                        <option value="Nursing / Public Health">Nursing / Public Health</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Business / Accounting">Business / Accounting</option>
                        <option value="Hospitality">Hospitality</option>
                        <option value="Social Work">Social Work</option>
                        <option value="Medicine">Medicine</option>
                        <option value="Development Studies">Development Studies (Nepal Special)</option>
                        <option value="Buddhism">Buddhist Studies (Nepal Special)</option>
                    </select>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                        <Globe className="w-4 h-4 text-blue-500" />
                        Preferred Countries (Select multiple)
                    </label>
                    <div className="flex flex-wrap gap-3">
                        {['Australia', 'Canada', 'Japan', 'South Korea', 'USA', 'UK', 'Nepal'].map(country => {
                            const isSelected = profile.preferredCountries.includes(country);
                            const isNepal = country === 'Nepal';
                            return (
                                <button
                                    key={country}
                                    onClick={() => toggleCountry(country)}
                                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                                        isSelected 
                                        ? isNepal ? 'bg-red-600 text-white border-red-600 shadow-md transform scale-105' : 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    {isSelected && <CheckCircle className="w-3 h-3 inline mr-1.5" />}
                                    {country} {isNepal && '🇳🇵'}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {profile.preferredCountries.includes('Nepal') && (
                     <div className="bg-red-50 p-5 rounded-xl border border-red-100 animate-fadeIn">
                        <div className="flex items-start gap-3">
                             <div className="bg-red-100 p-2 rounded-lg">
                                <Flag className="w-5 h-5 text-red-600" />
                             </div>
                             <div>
                                 <h4 className="font-bold text-red-800 text-sm">Study in the Himalayas</h4>
                                 <p className="text-xs text-red-700 mt-1">
                                    Nepal offers world-class affordability and unique programs in Medical Sciences, Engineering, and Humanities. 
                                    As an international student, you will need a <strong>Student Visa</strong>.
                                 </p>
                             </div>
                        </div>
                     </div>
                )}

                <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <h4 className="font-bold text-amber-800 text-sm">GTE / GS Statement Check</h4>
                            <p className="text-xs text-amber-700 mt-1 mb-3 leading-relaxed">
                                Visa regulations require a "Genuine Student" intent. 
                                Do you plan to return to your home country after studies?
                            </p>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer bg-white px-3 py-2 rounded-lg border border-amber-100 shadow-sm hover:shadow-md transition-shadow">
                                    <input 
                                        type="radio" 
                                        name="returnPlan" 
                                        className="text-amber-600 focus:ring-amber-500"
                                        checked={profile.returnPlan === true}
                                        onChange={() => setProfile({...profile, returnPlan: true})}
                                    />
                                    Yes, I will return.
                                </label>
                                <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer bg-white px-3 py-2 rounded-lg border border-amber-100 shadow-sm hover:shadow-md transition-shadow">
                                    <input 
                                        type="radio" 
                                        name="returnPlan" 
                                        className="text-amber-600 focus:ring-amber-500"
                                        checked={profile.returnPlan === false}
                                        onChange={() => setProfile({...profile, returnPlan: false})}
                                    />
                                    No, I plan to stay.
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        )}

        {/* STEP 5: Selection (Search + AI) */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">University & Course Selection</h2>
                    <p className="text-gray-600 text-sm mt-1">Shortlist universities you want to apply to.</p>
                </div>
                
                {/* Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button 
                        onClick={() => setSelectionMode('ai')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${selectionMode === 'ai' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        AI Recommend
                    </button>
                    <button 
                         onClick={() => setSelectionMode('search')}
                         className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${selectionMode === 'search' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Search Database
                    </button>
                </div>
            </div>

            {/* AI MODE */}
            {selectionMode === 'ai' && (
                <>
                 {isLoadingSuggestions ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
                        <p className="text-gray-900 font-bold text-lg">Analyzing Profile ({profile.citizenship})...</p>
                        <p className="text-gray-500 text-sm">Matching Universities & Assessing Visa Rules...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {suggestions.length > 0 && (
                            <div className="flex justify-between items-center mb-2">
                                <button 
                                    onClick={handleManualRegenerate}
                                    className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all shadow-sm"
                                >
                                    <RefreshCw className="w-3 h-3" />
                                    Regenerate Suggestions
                                </button>
                                <button 
                                    onClick={() => setShowComparisonModal(true)}
                                    disabled={coursesToCompare.length < 2}
                                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                                        coursesToCompare.length >= 2 
                                        ? 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100' 
                                        : 'bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed'
                                    }`}
                                >
                                    <ArrowLeftRight className="w-3 h-3" />
                                    Compare Selected ({coursesToCompare.length})
                                </button>
                            </div>
                        )}
                        {suggestions.map((course, idx) => {
                            const isCompared = coursesToCompare.includes(course);
                            const isAdded = profile.applications.some(a => a.universityName === course.universityName && a.courseName === course.courseName);
                            
                            return (
                            <div 
                                key={idx} 
                                className={`group relative border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl ${
                                    isAdded
                                    ? 'border-green-500 ring-1 ring-green-500 bg-green-50/10' 
                                    : 'border-gray-200 bg-white hover:border-blue-300'
                                }`}
                            >
                                <div className="absolute top-4 right-4 z-20 flex gap-2">
                                    <div 
                                        onClick={(e) => toggleComparison(course, e)}
                                        className={`cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                                        isCompared 
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                                        : 'bg-white/90 backdrop-blur text-gray-600 border-gray-200 hover:bg-gray-50 shadow-sm'
                                    }`}>
                                        {isCompared ? <CheckSquare className="w-3 h-3" /> : <Square className="w-3 h-3" />}
                                        {isCompared ? 'Comparing' : 'Compare'}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-3 pr-24">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{course.universityName}</h3>
                                            <p className="text-blue-600 font-medium text-sm mt-0.5">{course.courseName}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mb-4">
                                         <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${course.visaRisk === 'Low' ? 'bg-green-100 text-green-700' : course.visaRisk === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{course.visaRisk} Risk</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-gray-400" /><span>{course.location}</span></div>
                                        <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /><span>{course.tuitionFee}/yr</span></div>
                                    </div>
                                    <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
                                        <h4 className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1 mb-2"><Lightbulb className="w-3 h-3" /> SOP Talking Points</h4>
                                        <ul className="space-y-1.5">{course.sopTalkingPoints.map((point, i) => (<li key={i} className="text-xs text-gray-700 flex items-start gap-1.5"><span className="mt-1 w-1 h-1 bg-blue-400 rounded-full flex-shrink-0"></span>{point}</li>))}</ul>
                                    </div>
                                </div>
                                {isAdded ? (
                                    <div className="bg-green-600 text-white text-center py-3 font-bold text-sm tracking-wide flex items-center justify-center gap-2">
                                        <CheckCircle className="w-4 h-4" /> Added to List
                                    </div>
                                ) : (
                                    <button 
                                        onClick={() => addApplication({
                                            id: Date.now().toString() + idx,
                                            universityName: course.universityName,
                                            courseName: course.courseName,
                                            country: "Australia",
                                            tuitionFee: course.tuitionFee,
                                            status: 'Draft'
                                        })}
                                        className="w-full bg-gray-900 text-white text-center py-3 font-bold text-sm tracking-wide hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Plus className="w-4 h-4" /> Add to Applications
                                    </button>
                                )}
                            </div>
                        )})}
                    </div>
                )}
                </>
            )}

            {/* SEARCH MODE (Placeholder) */}
            {selectionMode === 'search' && (
                <div className="bg-white p-8 rounded-2xl border border-gray-200 text-center">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">Database Search</h3>
                    <p className="text-gray-500 mb-6">Manually browse through 500+ universities.</p>
                    <div className="relative max-w-md mx-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search university name..." 
                            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                            value={universitySearch}
                            onChange={(e) => setUniversitySearch(e.target.value)}
                        />
                    </div>
                    {/* Simple list of filtered mocks */}
                    <div className="mt-6 text-left max-h-60 overflow-y-auto">
                        {filteredUniversities.map(uni => (
                            <div key={uni.id} className="p-3 border-b border-gray-100 flex justify-between items-center hover:bg-gray-50">
                                <div>
                                    <div className="font-bold text-gray-800">{uni.name}</div>
                                    <div className="text-xs text-gray-500">{uni.country} • {uni.city}</div>
                                    {uni.courses && uni.courses.length > 0 && (
                                        <div className="text-xs text-gray-400 mt-1">
                                            Courses: {uni.courses.slice(0, 2).join(', ')}{uni.courses.length > 2 ? '...' : ''}
                                        </div>
                                    )}
                                </div>
                                <button 
                                    onClick={() => {
                                        setSelectedDbUni(uni);
                                        // If only one course, add directly; otherwise show selection
                                        if (uni.courses && uni.courses.length === 1) {
                                            addApplication({
                                                id: Date.now().toString(),
                                                universityName: uni.name,
                                                courseName: uni.courses[0],
                                                country: uni.country,
                                                tuitionFee: 'Contact for pricing',
                                                status: 'Draft'
                                            });
                                            setUniversitySearch(''); // Clear search
                                        } else if (uni.courses && uni.courses.length > 1) {
                                            setShowCourseSelectDialog(true);
                                        }
                                    }}
                                    className="text-xs font-bold text-blue-600 hover:underline px-3 py-1 hover:bg-blue-50 rounded transition-colors"
                                >
                                    Select
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
          </div>
        )}

        {/* STEP 6: Documents */}
        {currentStep === 6 && (
          <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
             <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Document Upload</h2>
              <p className="text-gray-500 text-sm">Upload necessary documents to complete your profile.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
                 {/* Passport */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Passport Copy</label>
                    <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors">
                        <UploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Drag and drop or <span className="text-blue-600 cursor-pointer">browse</span> to upload Passport</p>
                        <input 
                            type="file" 
                            className="hidden"
                            id="passport-upload"
                            onChange={(e) => handleFileChange('passportFile', e.target.files?.[0] || null)}
                        />
                        <label htmlFor="passport-upload" className="absolute inset-0 cursor-pointer"></label>
                        {profile.passportFile && (
                             <div className="mt-2 text-sm text-green-600 font-medium bg-green-50 inline-block px-3 py-1 rounded-full relative z-10">
                                {profile.passportFile.name}
                             </div>
                        )}
                    </div>
                </div>

                {/* English Test Report */}
                {profile.englishTest !== EnglishTest.NONE && (
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{profile.englishTest} Scorecard</label>
                        <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors">
                            <UploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Drag and drop or <span className="text-blue-600 cursor-pointer">browse</span> to upload Scorecard</p>
                            <input 
                                type="file" 
                                className="hidden"
                                id="english-upload"
                                onChange={(e) => handleFileChange('englishTestFile', e.target.files?.[0] || null)}
                            />
                            <label htmlFor="english-upload" className="absolute inset-0 cursor-pointer"></label>
                            {profile.englishTestFile && (
                                <div className="mt-2 text-sm text-green-600 font-medium bg-green-50 inline-block px-3 py-1 rounded-full relative z-10">
                                    {profile.englishTestFile.name}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
          </div>
        )}

      </div>

      {/* Navigation Footer */}
      <div className="p-6 bg-white border-t border-gray-200 flex justify-between items-center z-10">
        <button 
          onClick={handleBack}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>
        
        <button 
          onClick={handleNext}
          className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all hover:scale-105"
        >
          {currentStep === STEPS.length ? 'Finish & Save' : 'Continue'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};