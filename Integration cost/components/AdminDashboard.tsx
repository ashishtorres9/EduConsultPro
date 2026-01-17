import React from 'react';
import { 
  Users, 
  Clock, 
  DollarSign, 
  FileText,
  TrendingUp,
  MoreVertical,
  Activity
} from 'lucide-react';
import { StudentApplication } from '../types';

// Mock Data for Progress Tracking
const PROGRESS_DATA: StudentApplication[] = [
    {
        id: '1',
        name: 'Rajesh Sharma',
        location: 'Kathmandu',
        email: '', 
        phone: '', 
        academicLevel: '',
        status: 'Visa Application',
        progress: 75,
        visaRisk: 'Low',
        preferredCountries: ['Japan'],
        lastActivity: '2 hours ago'
    },
    {
        id: '2',
        name: 'Priya Adhikari',
        location: 'Pokhara',
        email: '', 
        phone: '', 
        academicLevel: '',
        status: 'Document Collection',
        progress: 45,
        visaRisk: 'Medium',
        preferredCountries: ['Canada'],
        lastActivity: '1 day ago'
    },
    {
        id: '3',
        name: 'Amit Gurung',
        location: 'Butwal',
        email: '', 
        phone: '', 
        academicLevel: '',
        status: 'Admission Offer',
        progress: 85,
        visaRisk: 'Low',
        preferredCountries: ['Australia'],
        lastActivity: '5 hours ago'
    },
    {
        id: '4',
        name: 'Sita Rai',
        location: 'Dharan',
        email: '', 
        phone: '', 
        academicLevel: '',
        status: 'Country & Course Selection',
        progress: 25,
        visaRisk: 'Low',
        preferredCountries: ['South Korea'],
        lastActivity: '30 mins ago'
    }
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-blue-700 rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome to EduConsult Pro</h1>
          <p className="text-blue-100 mb-6">Your Nepal Education Consultancy Management Dashboard</p>
          <div className="flex items-center gap-6 text-sm font-medium text-blue-100">
             <div className="flex items-center gap-2">
                 <Clock className="w-4 h-4" /> Today: 15/12/2025
             </div>
             <div className="flex items-center gap-2">
                 <Clock className="w-4 h-4" /> Active Students: 5
             </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Students This Month" 
          value="47" 
          subtext="+12% from last month" 
          icon={Users} 
          iconColor="text-blue-600"
        />
        <StatCard 
          title="Visa Success Rate (Japan)" 
          value="92%" 
          subtext="Excellent performance" 
          icon={Activity} 
          iconColor="text-green-600"
        />
        <StatCard 
          title="Revenue (NPR)" 
          value="Rs. 18.5L" 
          subtext="This month" 
          icon={DollarSign} 
          iconColor="text-amber-600"
        />
        <StatCard 
          title="Pending Documents" 
          value="12" 
          subtext="Need attention" 
          icon={FileText} 
          iconColor="text-red-500"
        />
      </div>

      {/* Progress Tracking */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Student Progress Tracking</h2>
          </div>

          <div className="space-y-4">
              {PROGRESS_DATA.map((student) => (
                  <div key={student.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                          <div>
                              <h3 className="font-bold text-gray-900">{student.name}</h3>
                              <div className="flex items-center gap-2 mt-1">
                                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                      getStatusColor(student.status)
                                  }`}>
                                      {student.status}
                                  </span>
                              </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                                <div className="flex items-center gap-1.5">
                                     {/* Simple Flag Mocks */}
                                     {student.preferredCountries?.includes('Japan') ? '🇯🇵' : 
                                      student.preferredCountries?.includes('Canada') ? '🇨🇦' : 
                                      student.preferredCountries?.includes('Australia') ? '🇦🇺' : '🇰🇷'}
                                     <span>{student.preferredCountries?.[0]}</span>
                                </div>
                                <span className="font-bold text-gray-900">{student.progress}%</span>
                                <button className="px-4 py-1.5 border border-gray-300 rounded-lg text-xs font-bold hover:bg-gray-50">
                                    View
                                </button>
                          </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                            style={{ width: `${student.progress}%` }}
                          ></div>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{title: string, value: string, subtext: string, icon: any, iconColor: string}> = ({ title, value, subtext, icon: Icon, iconColor }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between h-36">
        <div className="flex justify-between items-start">
            <h3 className="font-medium text-gray-600 text-sm">{title}</h3>
            <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div>
            <div className={`text-3xl font-bold mb-1 ${iconColor === 'text-green-600' ? 'text-green-600' : iconColor === 'text-amber-600' ? 'text-amber-600' : iconColor === 'text-red-500' ? 'text-red-500' : 'text-blue-600'}`}>
                {value}
            </div>
            <p className="text-xs text-gray-400">{subtext}</p>
        </div>
    </div>
);

function getStatusColor(status: string) {
    if (status.includes('Visa')) return 'bg-pink-100 text-pink-700';
    if (status.includes('Document')) return 'bg-amber-100 text-amber-700';
    if (status.includes('Admission')) return 'bg-cyan-100 text-cyan-700';
    return 'bg-purple-100 text-purple-700';
}