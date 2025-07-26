import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { 
  GraduationCap, Home, Users, BookOpen, Clock, 
  BarChart, FileText, Library, Settings, LogOut 
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [location] = useLocation();
  const { logoutMutation } = useAuth();

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Students", href: "/clients", icon: Users },
    { name: "Programs", href: "/projects", icon: BookOpen },
    { name: "Time Tracking", href: "/time-tracking", icon: Clock },
    { name: "Analytics", href: "/analytics", icon: BarChart },
    { name: "Reports", href: "/reports", icon: FileText },
    { name: "Knowledge Base", href: "/knowledge-base", icon: Library },
  ];

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className={cn(
      "fixed inset-y-0 left-0 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-30",
      isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
    )}>
      <div className="flex items-center px-6 py-4 border-b border-gray-200">
        <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <span className="ml-3 text-xl font-bold text-gray-900">EduConsult Pro</span>
      </div>
      
      <nav className="mt-6">
        <div className="px-3">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <div className={cn(
                  "flex items-center px-3 py-3 rounded-lg font-medium transition-colors mt-1",
                  isActive 
                    ? "text-emerald-600 bg-emerald-50" 
                    : "text-gray-600 hover:text-emerald-600 hover:bg-gray-100"
                )}>
                  <item.icon className="w-5 h-5" />
                  <span className="ml-3">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </div>
        
        <div className="border-t border-gray-200 mt-6 pt-6 px-3">
          <button className="flex items-center px-3 py-3 text-gray-600 hover:text-emerald-600 hover:bg-gray-100 rounded-lg transition-colors w-full">
            <Settings className="w-5 h-5" />
            <span className="ml-3">Settings</span>
          </button>
          
          <button 
            onClick={handleLogout}
            className="flex items-center px-3 py-3 text-gray-600 hover:text-emerald-600 hover:bg-gray-100 rounded-lg mt-1 transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="ml-3">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
