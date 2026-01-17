
import React from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  LayoutDashboard, 
  LogOut,
  Bell,
  Search,
  Users,
  GitBranch,
  University,
  FileText,
  FileStack,
  Stamp,
  Bot,
  MessageSquare,
  Smartphone,
  Settings,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { UserRole, StudentProfile } from '../types';

interface SidebarProps {
  currentRole: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  onLogout: () => void;
  studentProfile: StudentProfile | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentRole, 
  activeTab, 
  setActiveTab, 
  sidebarOpen, 
  setSidebarOpen,
  onLogout,
  studentProfile 
}) => {

  const NavItem = ({ icon: Icon, label, count, tag, active = false, onClick }: any) => (
    <button 
        onClick={onClick}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-1
        ${active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
    >
        <div className="flex items-center gap-3">
            <Icon className={`w-5 h-5 ${active ? 'text-blue-600' : 'text-gray-400'}`} />
            <span>{label}</span>
        </div>
        {count && <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${active ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{count}</span>}
        {tag && <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
            tag === 'New' ? 'bg-green-100 text-green-700' : 
            tag === 'Sync' ? 'bg-blue-100 text-blue-700' : 
            tag === 'Mobile' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
        }`}>{tag}</span>}
    </button>
  );

  return (
    <aside className={`bg-white border-r border-gray-200 w-72 flex-shrink-0 fixed h-full z-30 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
             <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold mr-3 ${currentRole === 'student' ? 'bg-blue-600' : currentRole === 'counselor' ? 'bg-purple-600' : 'bg-emerald-600'}`}>
               {currentRole === 'student' ? <GraduationCap className="w-5 h-5" /> : currentRole === 'counselor' ? <Briefcase className="w-5 h-5" /> : <LayoutDashboard className="w-5 h-5" />}
             </div>
             <div>
                 <h1 className="font-bold text-gray-900 text-lg leading-tight">CMST</h1>
                 <p className="text-xs text-gray-500 capitalize">{currentRole} Portal</p>
             </div>
             <button className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}>
                 <LogOut className="w-4 h-4" />
             </button>
        </div>

        <div className="p-4 overflow-y-auto h-[calc(100vh-64px)] pb-20">
             <div className="mb-6 flex items-center gap-3 px-2">
                 <div className={`w-10 h-10 rounded-full text-white flex items-center justify-center font-bold ${currentRole === 'student' ? 'bg-blue-600' : 'bg-gray-800'}`}>
                    {currentRole === 'student' ? 'S' : 'U'}
                 </div>
                 <div>
                     <p className="text-sm font-bold text-gray-900 capitalize">{currentRole || 'User'}</p>
                     <p className="text-xs text-gray-500">Online</p>
                 </div>
                 <button className="ml-auto text-gray-400 hover:text-gray-600">
                     <Bell className="w-4 h-4" />
                 </button>
             </div>

             {/* Role Based Navigation */}
             <nav className="space-y-1">
                 {currentRole === 'student' ? (
                     <>
                        <NavItem icon={LayoutDashboard} label="My Application" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
                        <NavItem icon={Sparkles} label="Counseling Session" active={activeTab === 'Counseling Session'} onClick={() => setActiveTab('Counseling Session')} tag="AI" />
                        <NavItem icon={FileStack} label="My Documents" />
                        <NavItem icon={BookOpen} label="Course Search" />
                     </>
                 ) : (
                     <>
                        {/* Admin/Counselor Navigation */}
                         <div className="relative mb-6">
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                             <input type="text" placeholder="Search..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                         </div>
                         <NavItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
                         <NavItem icon={GitBranch} label="Workflow Manager" tag="Sync" />
                         <NavItem icon={Users} label="Nepal Students" count={12} active={activeTab === 'Nepal Students'} onClick={() => setActiveTab('Nepal Students')} />
                         <NavItem icon={University} label="Universities" count={85} />
                         <NavItem icon={FileText} label="Applications" count={24} />
                         <NavItem icon={FileStack} label="Documents" count={156} />
                         <NavItem icon={Stamp} label="Visas" count={8} />
                         
                         <div className="pt-4 pb-2">
                             <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Growth</p>
                         </div>
                         <NavItem icon={Bot} label="AI & Automation" tag="New" />
                         <NavItem icon={MessageSquare} label="Communication Hub" tag="New" />
                         <NavItem icon={Smartphone} label="Mobile Dashboard" tag="Mobile" />
                     </>
                 )}
             </nav>
        </div>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 bg-white">
             <NavItem icon={Settings} label="Settings" />
             <button 
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-1"
             >
                 <LogOut className="w-5 h-5" />
                 <span>Logout</span>
             </button>
        </div>
    </aside>
  );
};
