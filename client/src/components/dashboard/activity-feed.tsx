import { Clock, User, BookOpen, FileText, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ActivityFeed() {
  const activities = [
    {
      id: 1,
      type: "student_added",
      title: "New student registered",
      description: "Sarah Johnson joined the Graduate Program",
      time: "2 minutes ago",
      icon: User,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      type: "program_updated",
      title: "Program status updated",
      description: "Computer Science Masters - Application submitted",
      time: "15 minutes ago",
      icon: BookOpen,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      type: "document_uploaded",
      title: "Documents uploaded",
      description: "Michael Chen submitted required transcripts",
      time: "1 hour ago",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      type: "task_completed",
      title: "Task completed",
      description: "Application review for Emma Wilson finished",
      time: "2 hours ago",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      id: 5,
      type: "meeting_scheduled",
      title: "Meeting scheduled",
      description: "Consultation with David Brown at 2:00 PM",
      time: "3 hours ago",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <div className="cmst-card">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
            Live
          </Badge>
        </div>
        <p className="text-sm text-slate-500 mt-1">Latest updates from your consultancy</p>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <div className={`w-10 h-10 ${activity.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <activity.icon className={`h-5 w-5 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900">{activity.title}</p>
                <p className="text-sm text-slate-600 mt-1">{activity.description}</p>
                <p className="text-xs text-slate-500 mt-2 flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View all activities
          </button>
        </div>
      </div>
    </div>
  );
}