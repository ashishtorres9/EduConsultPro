import { Plus, Upload, Calendar, FileText, Users, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function QuickActions() {
  const actions = [
    {
      title: "Add New Student",
      description: "Register a new student in the system",
      icon: Users,
      href: "/clients",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200",
      iconColor: "text-blue-600"
    },
    {
      title: "Create Program",
      description: "Set up a new education program",
      icon: Plus,
      href: "/projects",
      color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200",
      iconColor: "text-green-600"
    },
    {
      title: "Schedule Meeting",
      description: "Book a consultation session",
      icon: Calendar,
      href: "#",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200",
      iconColor: "text-purple-600"
    },
    {
      title: "Upload Documents",
      description: "Add student documents",
      icon: Upload,
      href: "#",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200",
      iconColor: "text-orange-600"
    },
    {
      title: "Generate Report",
      description: "Create progress reports",
      icon: FileText,
      href: "/reports",
      color: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200",
      iconColor: "text-indigo-600"
    },
    {
      title: "Send Message",
      description: "Communicate with students",
      icon: MessageSquare,
      href: "#",
      color: "bg-teal-50 hover:bg-teal-100 text-teal-700 border-teal-200",
      iconColor: "text-teal-600"
    }
  ];

  return (
    <div className="cmst-card mb-8">
      <div className="p-6 border-b border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
        <p className="text-sm text-slate-500 mt-1">Common tasks and shortcuts</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button
                variant="outline"
                className={`h-auto p-4 flex flex-col items-center text-center space-y-2 ${action.color} transition-all duration-200`}
              >
                <action.icon className={`h-8 w-8 ${action.iconColor}`} />
                <div>
                  <h4 className="font-semibold text-sm">{action.title}</h4>
                  <p className="text-xs opacity-75">{action.description}</p>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}