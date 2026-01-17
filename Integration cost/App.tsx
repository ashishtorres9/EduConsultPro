
import React, { useState } from 'react';
import { CounselingWizard } from './components/CounselingWizard';
import { AIChat } from './components/AIChat';
import { AdminDashboard } from './components/AdminDashboard';
import { CounselorDashboard } from './components/CounselorDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { Sidebar } from './components/Sidebar';
import { UserRole, StudentProfile } from './types';
import { 
  GraduationCap, 
  Briefcase, 
  LayoutDashboard, 
  Menu
} from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Student State
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);

  const handleLogout = () => {
      setCurrentRole(null);
      setStudentProfile(null);
      setActiveTab('Dashboard');
  };

  // Role Selection Screen (Simulating Login)
  if (!currentRole) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl font-bold text-white mb-2">CMST <span className="text-blue-500">Global</span></h1>
          <p className="text-slate-400">Select your portal to continue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
          {/* Student Portal */}
          <button 
            onClick={() => { setCurrentRole('student'); setActiveTab('Dashboard'); }}
            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 text-left hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-900/50 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Student Portal</h3>
            <p className="text-sm text-slate-400">Plan your study abroad journey with AI guidance.</p>
          </button>

          {/* Counselor Portal */}
          <button 
            onClick={() => { setCurrentRole('counselor'); setActiveTab('Nepal Students'); }}
            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 text-left hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-purple-900/50 group-hover:scale-110 transition-transform">
              <Briefcase className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Counselor Portal</h3>
            <p className="text-sm text-slate-400">Manage students, review applications, and verify documents.</p>
          </button>

          {/* Admin Portal */}
          <button 
            onClick={() => { setCurrentRole('admin'); setActiveTab('Dashboard'); }}
            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 text-left hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-900/50 group-hover:scale-110 transition-transform">
              <LayoutDashboard className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Admin Portal</h3>
            <p className="text-sm text-slate-400">Business insights, staff management, and system settings.</p>
          </button>
        </div>
        
        <p className="mt-12 text-slate-600 text-xs">© 2025 EduConsult Pro</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar 
        currentRole={currentRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={handleLogout}
        studentProfile={studentProfile}
      />

      {/* Main Content */}
      <div className="flex-1 lg:ml-72 flex flex-col min-w-0 bg-gray-50">
          {/* Mobile Header */}
          <header className="bg-white border-b border-gray-200 h-16 lg:hidden flex items-center px-4 justify-between sticky top-0 z-20">
              <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-gray-600">
                  <Menu className="w-6 h-6" />
              </button>
              <span className="font-bold text-gray-900">CMST Pro</span>
              <div className="w-8"></div>
          </header>

          <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
              {currentRole === 'student' && activeTab === 'Counseling Session' ? (
                  <CounselingWizard 
                    initialProfile={studentProfile}
                    onComplete={(updatedProfile) => {
                      setStudentProfile(updatedProfile);
                      setActiveTab('Dashboard');
                    }} 
                  />
              ) : currentRole === 'student' && activeTab === 'Dashboard' ? (
                  <StudentDashboard 
                    profile={studentProfile} 
                    onStartCounseling={() => setActiveTab('Counseling Session')}
                  />
              ) : activeTab === 'Dashboard' && currentRole === 'admin' ? (
                  <AdminDashboard />
              ) : activeTab === 'Nepal Students' ? (
                  <CounselorDashboard />
              ) : (
                  <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400">
                      <LayoutDashboard className="w-16 h-16 mb-4 opacity-20" />
                      <p className="text-lg font-medium">Under Development</p>
                      <p className="text-sm">This module is coming soon.</p>
                  </div>
              )}
          </main>
          
          {/* Chat is available for students globally */}
          {currentRole === 'student' && <AIChat />}
      </div>
    </div>
  );
}
