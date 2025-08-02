import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatNPR, formatNPRCompact, formatPercentage } from "@/utils/format";
import { 
  Users, 
  GraduationCap, 
  FileText, 
  Plane, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Calendar,
  Globe,
  DollarSign,
  Award
} from "lucide-react";

export default function Dashboard() {
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/dashboard"],
  });

  // Nepal-specific consultancy metrics
  const metrics = {
    studentsThisMonth: 47,
    visaSuccessRateJapan: 92,
    revenueNPR: 1850000,
    pendingDocumentSubmissions: 12,
    topAgent: "Sunita Thapa",
    totalStudents: 47,
    activeApplications: 45,
    visaApprovals: 12,
    monthlyRevenue: 850000,
    upcomingDeadlines: 8,
    pendingDocuments: 23,
    successRate: 92,
  };

  const recentStudents = [
    { name: "Rajesh Sharma", status: "visa_application", country: "🇯🇵 Japan", progress: 75 },
    { name: "Priya Adhikari", status: "document_collection", country: "🇨🇦 Canada", progress: 45 },
    { name: "Amit Gurung", status: "admission_offer", country: "🇦🇺 Australia", progress: 85 },
    { name: "Sita Rai", status: "choose_country_course", country: "🇰🇷 South Korea", progress: 25 },
    { name: "Binod Thapa", status: "pre_departure_training", country: "🇺🇸 USA", progress: 95 }
  ];

  const upcomingTasks = [
    { task: "Follow up with Rajesh about visa interview prep", dueDate: "Today", priority: "high" },
    { task: "Review Priya's IELTS documents", dueDate: "Tomorrow", priority: "medium" },
    { task: "Submit Amit's application to University of Melbourne", dueDate: "Jan 29", priority: "high" },
    { task: "Schedule counseling session with new inquiry", dueDate: "Jan 30", priority: "low" }
  ];

  const getStatusLabel = (status: string) => {
    const statusMap: { [key: string]: string } = {
      "inquiry": "Initial Inquiry",
      "counseling": "Counseling Session",
      "choose_country_course": "Country & Course Selection",
      "document_collection": "Document Collection",
      "university_application": "University Application",
      "admission_offer": "Admission Offer",
      "visa_application": "Visa Application",
      "visa_approved": "Visa Approved",
      "pre_departure_training": "Pre-Departure Training",
      "student_departs": "Student Departed",
      "alumni_network": "Alumni Network"
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "inquiry": return "bg-gray-100 text-gray-700";
      case "counseling": return "bg-blue-100 text-blue-700";
      case "choose_country_course": return "bg-purple-100 text-purple-700";
      case "document_collection": return "bg-yellow-100 text-yellow-700";
      case "university_application": return "bg-orange-100 text-orange-700";
      case "admission_offer": return "bg-cyan-100 text-cyan-700";
      case "visa_application": return "bg-pink-100 text-pink-700";
      case "visa_approved": return "bg-green-100 text-green-700";
      case "pre_departure_training": return "bg-indigo-100 text-indigo-700";
      case "student_departs": return "bg-emerald-100 text-emerald-700";
      case "alumni_network": return "bg-slate-100 text-slate-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-l-red-500 bg-red-50";
      case "medium": return "border-l-yellow-500 bg-yellow-50";
      case "low": return "border-l-green-500 bg-green-50";
      default: return "border-l-gray-500 bg-gray-50";
    }
  };

  if (isLoading) {
    return (
      <MainLayout title="Dashboard">
        <div className="space-y-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">Welcome to EduConsult Pro</h1>
          <p className="text-blue-100">Your Nepal Education Consultancy Management Dashboard</p>
          <div className="mt-4 flex items-center space-x-6 text-sm">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Today: {new Date().toLocaleDateString()}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Active Students: {recentStudents.length}
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Students This Month</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{metrics.studentsThisMonth}</div>
              <p className="text-xs text-gray-500">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Visa Success Rate (Japan)</CardTitle>
              <Award className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{metrics.visaSuccessRateJapan}%</div>
              <p className="text-xs text-gray-500">Excellent performance</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue (NPR)</CardTitle>
              <DollarSign className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{formatNPRCompact(metrics.revenueNPR)}</div>
              <p className="text-xs text-gray-500">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Documents</CardTitle>
              <FileText className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{metrics.pendingDocumentSubmissions}</div>
              <p className="text-xs text-gray-500">Need attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Student Progress Tracking */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                  Student Progress Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentStudents.map((student, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{student.name}</h4>
                          <span className="text-sm">{student.country}</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <Badge className={getStatusColor(student.status)} variant="secondary">
                            {getStatusLabel(student.status)}
                          </Badge>
                          <span className="text-sm text-gray-500">{student.progress}%</span>
                        </div>
                        <Progress value={student.progress} className="h-2" />
                      </div>
                      <Button variant="outline" size="sm" className="ml-4">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Tasks */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-orange-600" />
                  Upcoming Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task, index) => (
                    <div key={index} className={`p-3 rounded-lg border-l-4 ${getPriorityColor(task.priority)}`}>
                      <p className="text-sm font-medium line-clamp-2">{task.task}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{task.dueDate}</span>
                        <Badge variant={task.priority === "high" ? "destructive" : task.priority === "medium" ? "default" : "secondary"}>
                          {task.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" variant="outline">
                  View All Tasks
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions & Top Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button className="h-16 flex flex-col items-center justify-center">
                  <Users className="w-6 h-6 mb-1" />
                  <span className="text-sm">Register Student</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <GraduationCap className="w-6 h-6 mb-1" />
                  <span className="text-sm">Add University</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <FileText className="w-6 h-6 mb-1" />
                  <span className="text-sm">Upload Documents</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Plane className="w-6 h-6 mb-1" />
                  <span className="text-sm">Track Visa</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Top Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium">Top Agent (by enrollments)</p>
                    <p className="text-sm text-gray-600">{metrics.topAgent}</p>
                  </div>
                  <Award className="w-8 h-8 text-yellow-600" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Popular Destinations</h4>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>🇯🇵 Japan</span>
                      <span className="font-medium">35%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>🇨🇦 Canada</span>
                      <span className="font-medium">25%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>🇦🇺 Australia</span>
                      <span className="font-medium">20%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>🇰🇷 South Korea</span>
                      <span className="font-medium">15%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Automated Reminders Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">System Automation Active</h4>
                <div className="text-sm text-blue-700 mt-1">
                  <p>• The system sends <strong>automated reminders</strong> for follow-ups</p>
                  <p>• Managers get <strong>progress dashboards</strong> for student tracking</p>
                  <p>• Agents earn <strong>commission tracking</strong> for successful placements</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}