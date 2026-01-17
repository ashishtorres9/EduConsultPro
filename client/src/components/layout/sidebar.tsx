import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { 
  GraduationCap, Home, Users, BookOpen, Clock, 
  BarChart, FileText, Library, Settings, LogOut, 
  ChevronDown, Bell, Search, Bot, MessageCircle, Target, Workflow
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [location] = useLocation();
  const { logoutMutation, user } = useAuth();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const navigation = [
    { 
      name: "Dashboard", 
      href: "/", 
      icon: Home,
      badge: null,
      color: "text-blue-600"
    },
    { 
      name: "Workflow Manager", 
      href: "/workflow", 
      icon: Workflow,
      badge: "Sync",
      color: "text-indigo-600"
    },
    { 
      name: "Nepal Students", 
      href: "/students", 
      icon: Users,
      badge: "12",
      color: "text-green-600"
    },
    { 
      name: "Counseled Students", 
      href: "/counseled-students", 
      icon: GraduationCap,
      badge: null,
      color: "text-blue-600"
    },
    { 
      name: "Universities", 
      href: "/universities", 
      icon: BookOpen,
      badge: "85",
      color: "text-purple-600"
    },
    { 
      name: "Applications", 
      href: "/applications", 
      icon: FileText,
      badge: "24",
      color: "text-orange-600"
    },
    { 
      name: "Documents", 
      href: "/documents", 
      icon: Library,
      badge: "156",
      color: "text-indigo-600"
    },
    { 
      name: "Visas", 
      href: "/visas", 
      icon: Clock,
      badge: "8",
      color: "text-red-600"
    },
    { 
      name: "AI & Automation", 
      href: "/ai-automation", 
      icon: Bot,
      badge: "New",
      color: "text-purple-600"
    },
    { 
      name: "Communication Hub", 
      href: "/communication", 
      icon: MessageCircle,
      badge: "New",
      color: "text-blue-600"
    },
    { 
      name: "Leads Management", 
      href: "/leads", 
      icon: Target,
      badge: "New",
      color: "text-green-600"
    },
    { 
      name: "Mobile Dashboard", 
      href: "/mobile-dashboard", 
      icon: Home,
      badge: "Mobile",
      color: "text-purple-600"
    },
    { 
      name: "Analytics", 
      href: "/analytics", 
      icon: BarChart,
      badge: null,
      color: "text-teal-600"
    },
    { 
      name: "Reports", 
      href: "/reports", 
      icon: FileText,
      badge: "3",
      color: "text-slate-600"
    },
  ];

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className={cn(
      "fixed inset-y-0 left-0 w-72 cmst-sidebar transform transition-all duration-300 ease-in-out z-30",
      isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>
          <div className="ml-3">
            <h1 className="text-xl font-bold text-slate-900">CMST</h1>
            <p className="text-xs text-slate-500">Education Portal</p>
          </div>
        </div>
        <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100" onClick={onToggle}>
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* User Profile */}
      <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {user?.username?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-semibold text-slate-900">{user?.username}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role || 'User'}</p>
          </div>
          <Bell className="h-4 w-4 text-slate-400" />
        </div>
      </div>

      {/* Search */}
      <div className="px-6 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
          />
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <div className={cn(
                  "cmst-nav-item",
                  isActive && "active"
                )}>
                  <item.icon className={cn("w-5 h-5 mr-3", isActive ? item.color : "text-slate-500 group-hover:text-blue-600")} />
                  <span className="flex-1 text-sm font-medium">{item.name}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto bg-blue-100 text-blue-700 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-slate-200 mt-8 pt-6 space-y-1">
          <button className="cmst-nav-item w-full text-left">
            <Settings className="w-5 h-5 mr-3 text-slate-500 group-hover:text-blue-600" />
            <span className="flex-1 text-sm font-medium">Settings</span>
          </button>
          
          <button 
            onClick={handleLogout}
            className="cmst-nav-item w-full text-left hover:text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-5 h-5 mr-3 text-slate-500 group-hover:text-red-600" />
            <span className="flex-1 text-sm font-medium">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}