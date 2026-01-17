import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  MoreHorizontal, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowLeft
} from 'lucide-react';
import { StudentApplication, DegreeLevel, GapReason } from '../types';

// Mock Data for Counselor
const MOCK_APPLICATIONS: StudentApplication[] = [
    {
        id: 'APP-001',
        name: 'Kevin Melendez',
        email: 'mucopy@mailinator.com',
        phone: '+1 (368) 729-9351',
        location: 'Nawalparasi, Karnali Province',
        preferredCountries: ['Canada', 'Germany'],
        academicLevel: 'Master',
        status: 'Initial Inquiry',
        progress: 10,
        visaRisk: 'Medium',
        lastActivity: '2 hours ago',
        assignedCounselor: 'Me',
        profileData: {
            englishScoreOverall: '6.5',
            degree: DegreeLevel.BACHELORS,
            university: 'TU',
            hasGap: true,
            gapReason: GapReason.WORK
        }
    },
    {
        id: 'APP-002',
        name: 'Hari Neupane',
        email: 'test@test.com',
        phone: '9867453615',
        location: 'Kathmandu, Bagmati',
        preferredCountries: ['Japan'],
        academicLevel: 'Bachelor',
        status: 'Visa Application',
        progress: 60,
        visaRisk: 'Low',
        lastActivity: '1 day ago',
        assignedCounselor: 'Me',
        profileData: {
            englishScoreOverall: '6.0',
            degree: DegreeLevel.PLUS_TWO,
            university: 'NEB'
        }
    },
    {
        id: 'APP-003',
        name: 'Shyam Sharma',
        email: 'hari.sharma@gmail.com',
        phone: '9841123456',
        location: 'Kailali',
        preferredCountries: ['Germany'],
        academicLevel: 'Bachelor',
        status: 'Reviewing',
        progress: 30,
        visaRisk: 'Low',
        lastActivity: '3 days ago',
        assignedCounselor: 'Me',
    }
];

export const CounselorDashboard: React.FC = () => {
    // Search & Filter State
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [filterCountry, setFilterCountry] = useState('');
    const [filterRisk, setFilterRisk] = useState('');
    
    // Selection State
    const [selectedStudent, setSelectedStudent] = useState<StudentApplication | null>(null);

    // Extract unique countries for filter dropdown
    const availableCountries = useMemo(() => {
        const countries = new Set<string>();
        MOCK_APPLICATIONS.forEach(app => {
            app.preferredCountries?.forEach(c => countries.add(c));
        });
        return Array.from(countries);
    }, []);

    // Filter Logic
    const filteredApps = MOCK_APPLICATIONS.filter(app => {
        const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              app.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCountry = filterCountry ? app.preferredCountries?.includes(filterCountry) : true;
        const matchesRisk = filterRisk ? app.visaRisk === filterRisk : true;

        return matchesSearch && matchesCountry && matchesRisk;
    });

    const activeFiltersCount = (filterCountry ? 1 : 0) + (filterRisk ? 1 : 0);

    const clearFilters = () => {
        setFilterCountry('');
        setFilterRisk('');
        setSearchTerm('');
    };

    return (
        <div className="flex h-[calc(100vh-80px)] bg-gray-50 animate-fadeIn">
            {/* Sidebar List (Collapses on mobile if detailed view is open) */}
            <div className={`w-full lg:w-96 bg-white border-r border-gray-200 flex flex-col ${selectedStudent ? 'hidden lg:flex' : 'flex'}`}>
                <div className="p-4 border-b border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-bold text-lg text-gray-800">Students</h2>
                        <button 
                            onClick={() => setShowFilters(!showFilters)}
                            className={`p-2 rounded-lg transition-colors relative ${showFilters || activeFiltersCount > 0 ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            {activeFiltersCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                            )}
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-3">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search name or ID..." 
                            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Filter Panel */}
                    {showFilters && (
                        <div className="mb-3 p-3 bg-gray-50 rounded-xl border border-gray-200 animate-fadeIn">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-gray-500 uppercase">Filters</span>
                                <button onClick={clearFilters} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                                    <RotateCcw className="w-3 h-3" /> Reset
                                </button>
                            </div>
                            <div className="space-y-2">
                                <select 
                                    className="w-full p-2 text-sm border border-gray-300 rounded-lg bg-white"
                                    value={filterCountry}
                                    onChange={(e) => setFilterCountry(e.target.value)}
                                >
                                    <option value="">All Countries</option>
                                    {availableCountries.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                
                                <select 
                                    className="w-full p-2 text-sm border border-gray-300 rounded-lg bg-white"
                                    value={filterRisk}
                                    onChange={(e) => setFilterRisk(e.target.value)}
                                >
                                    <option value="">All Risk Levels</option>
                                    <option value="Low">Low Risk</option>
                                    <option value="Medium">Medium Risk</option>
                                    <option value="High">High Risk</option>
                                </select>
                            </div>
                        </div>
                    )}

                    <div className="flex gap-2">
                         <button className="flex-1 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 rounded-md border border-blue-100">All ({filteredApps.length})</button>
                         <button className="flex-1 py-1.5 text-xs font-medium bg-white text-gray-600 rounded-md border border-gray-200 hover:bg-gray-50">New</button>
                         <button className="flex-1 py-1.5 text-xs font-medium bg-white text-gray-600 rounded-md border border-gray-200 hover:bg-gray-50">Attention</button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {filteredApps.length > 0 ? (
                        filteredApps.map(app => (
                            <div 
                                key={app.id} 
                                onClick={() => setSelectedStudent(app)}
                                className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${selectedStudent?.id === app.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'border-l-4 border-l-transparent'}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-gray-900 text-sm">{app.name}</h3>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                        app.visaRisk === 'Low' ? 'bg-green-100 text-green-700' : 
                                        app.visaRisk === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                                        'bg-red-100 text-red-700'
                                    }`}>
                                        {app.visaRisk} Risk
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 mb-2 truncate">{app.location}</p>
                                <div className="flex justify-between items-center">
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${getStatusColor(app.status)}`}>
                                        {app.status}
                                    </span>
                                    <span className="text-[10px] text-gray-400">{app.lastActivity}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-8 text-center text-gray-500">
                            <p className="text-sm">No students found matching your filters.</p>
                            <button onClick={clearFilters} className="text-xs text-blue-600 font-medium mt-2 hover:underline">Clear Filters</button>
                        </div>
                    )}
                </div>
            </div>

            {/* Detail View (Consultant View) */}
            <div className={`flex-1 flex-col overflow-hidden bg-gray-50 ${selectedStudent ? 'flex' : 'hidden lg:flex'}`}>
                {selectedStudent ? (
                    <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                        {/* Mobile Back Button */}
                        <button 
                            onClick={() => setSelectedStudent(null)}
                            className="lg:hidden mb-4 flex items-center gap-2 text-gray-600 font-medium"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to List
                        </button>

                        {/* Header */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold text-2xl">
                                        {selectedStudent.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h1>
                                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-gray-500 mt-1">
                                            <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {selectedStudent.email}</span>
                                            <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {selectedStudent.phone}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3 w-full md:w-auto">
                                    <button className="flex-1 md:flex-none px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">Request Docs</button>
                                    <button className="flex-1 md:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Approve Profile</button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Left Column: Details */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Application Status Tracker */}
                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
                                    <h3 className="font-bold text-gray-800 mb-4">Application Workflow</h3>
                                    <div className="flex items-center justify-between relative min-w-[500px]">
                                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 -z-10"></div>
                                        {['Initial Inquiry', 'Reviewing', 'Offer Letter', 'Visa Application', 'Approved'].map((step, i) => {
                                            const statuses = ['Initial Inquiry', 'Reviewing', 'Offer Letter', 'Visa Application', 'Approved'];
                                            const currentIdx = statuses.indexOf(selectedStudent.status);
                                            const isActive = currentIdx >= i;
                                            
                                            return (
                                                <div key={step} className="flex flex-col items-center bg-white px-2">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                                                        isActive ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-300 text-gray-400'
                                                    }`}>
                                                        {i + 1}
                                                    </div>
                                                    <span className={`text-xs mt-2 font-medium ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>{step}</span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>

                                {/* AI Insight */}
                                <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                                    <h3 className="font-bold text-indigo-900 mb-3 flex items-center gap-2">
                                        <AlertTriangle className="w-5 h-5" /> AI Risk Analysis
                                    </h3>
                                    <p className="text-sm text-indigo-800 leading-relaxed">
                                        The student has a <strong>{selectedStudent.visaRisk} Visa Risk</strong>. 
                                        {selectedStudent.visaRisk === 'High' 
                                            ? ' Major concerns detected: Academic gap > 2 years without solid work evidence.' 
                                            : ' Profile looks solid. Academic progression is logical and English scores are sufficient.'
                                        }
                                    </p>
                                    <div className="mt-4 flex gap-2">
                                        <span className="bg-white px-3 py-1 rounded border border-indigo-200 text-xs font-medium text-indigo-700">English: {selectedStudent.profileData?.englishScoreOverall || 'N/A'}</span>
                                        <span className="bg-white px-3 py-1 rounded border border-indigo-200 text-xs font-medium text-indigo-700">Level: {selectedStudent.academicLevel}</span>
                                    </div>
                                </div>

                                {/* Files */}
                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                    <h3 className="font-bold text-gray-800 mb-4">Uploaded Documents</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                                            <FileText className="w-8 h-8 text-red-500" />
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">Passport.pdf</p>
                                                <p className="text-xs text-gray-400">2.4 MB • Uploaded yesterday</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                                            <FileText className="w-8 h-8 text-blue-500" />
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">IELTS_Score.pdf</p>
                                                <p className="text-xs text-gray-400">1.1 MB • Uploaded yesterday</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Notes */}
                            <div className="lg:col-span-1">
                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full flex flex-col">
                                    <h3 className="font-bold text-gray-800 mb-4">Counselor Notes</h3>
                                    <div className="flex-1 bg-yellow-50 rounded-lg p-4 mb-4 border border-yellow-100 overflow-y-auto min-h-[200px]">
                                        <div className="mb-4">
                                            <p className="text-xs text-gray-500 mb-1">Today, 10:30 AM</p>
                                            <p className="text-sm text-gray-800">Student requested information about regional universities in Australia.</p>
                                        </div>
                                        <div className="mb-4">
                                            <p className="text-xs text-gray-500 mb-1">Yesterday</p>
                                            <p className="text-sm text-gray-800">Initial profile review completed.</p>
                                        </div>
                                    </div>
                                    <div>
                                        <textarea 
                                            placeholder="Add a note..." 
                                            className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 mb-2"
                                            rows={3}
                                        ></textarea>
                                        <button className="w-full py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800">Add Note</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
                        <FileText className="w-16 h-16 mb-4 opacity-20" />
                        <p className="text-lg font-medium">Select a student to view details</p>
                        <p className="text-sm opacity-60">Click on any student card from the left sidebar.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

function getStatusColor(status: string) {
    switch (status) {
        case 'Initial Inquiry': return 'bg-blue-100 text-blue-700';
        case 'Reviewing': return 'bg-amber-100 text-amber-700';
        case 'Visa Application': return 'bg-purple-100 text-purple-700';
        case 'Offer Letter': return 'bg-green-100 text-green-700';
        case 'Approved': return 'bg-emerald-100 text-emerald-700';
        default: return 'bg-gray-100 text-gray-600';
    }
}