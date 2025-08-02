import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StudentJourneyTracker } from './student-journey-tracker';
import { LeadConversionPipeline } from './lead-conversion-pipeline';
import { DemoToConversionFlow } from './demo-to-conversion-flow';
import { formatNPRCompact, formatPercentage, formatNepalDate } from '@/utils/format';
import {
  Users,
  TrendingUp,
  GraduationCap,
  Plane,
  DollarSign,
  Calendar,
  Bell,
  MessageCircle,
  CheckCircle,
  Clock,
  AlertTriangle,
  BarChart3,
  Globe,
  Award
} from 'lucide-react';

interface DashboardMetrics {
  totalStudents: number;
  activeApplications: number;
  totalLeads: number;
  conversionRate: number;
  monthlyRevenue: number;
  visaSuccessRate: number;
  pendingTasks: number;
  upcomingDeadlines: number;
}

interface RecentActivity {
  id: string;
  type: 'lead' | 'student' | 'application' | 'visa' | 'payment';
  message: string;
  timestamp: string;
  priority: 'low' | 'medium' | 'high';
  studentName?: string;
  status?: string;
}

interface UpcomingTask {
  id: string;
  title: string;
  studentName: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  type: string;
  description: string;
}

export function SynchronizedDashboard() {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Fetch dashboard data
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['/api/dashboard/metrics'],
    placeholderData: {
      totalStudents: 127,
      activeApplications: 45,
      totalLeads: 38,
      conversionRate: 72,
      monthlyRevenue: 2750000,
      visaSuccessRate: 88,
      pendingTasks: 23,
      upcomingDeadlines: 8
    } as DashboardMetrics
  });

  // Fetch recent activities
  const { data: activities } = useQuery({
    queryKey: ['/api/dashboard/activities'],
    placeholderData: [
      {
        id: '1',
        type: 'student',
        message: 'New student registration completed',
        timestamp: '2025-01-27T09:30:00',
        priority: 'medium',
        studentName: 'Rajesh Sharma',
        status: 'document_collection'
      },
      {
        id: '2',
        type: 'visa',
        message: 'Visa approved for student',
        timestamp: '2025-01-27T08:15:00',
        priority: 'high',
        studentName: 'Priya Adhikari',
        status: 'visa_approved'
      },
      {
        id: '3',
        type: 'application',
        message: 'University application submitted',
        timestamp: '2025-01-27T07:45:00',
        priority: 'medium',
        studentName: 'Amit Gurung',
        status: 'university_application'
      },
      {
        id: '4',
        type: 'lead',
        message: 'New lead from website inquiry',
        timestamp: '2025-01-27T06:20:00',
        priority: 'low',
        studentName: 'Sita Rai'
      },
      {
        id: '5',
        type: 'payment',
        message: 'Payment received for consultation',
        timestamp: '2025-01-26T16:30:00',
        priority: 'medium',
        studentName: 'Binod Thapa'
      }
    ] as RecentActivity[]
  });

  // Fetch upcoming tasks
  const { data: upcomingTasks } = useQuery({
    queryKey: ['/api/dashboard/tasks'],
    placeholderData: [
      {
        id: '1',
        title: 'Follow up on visa interview preparation',
        studentName: 'Rajesh Sharma',
        dueDate: '2025-01-28',
        priority: 'high',
        type: 'visa_prep',
        description: 'Schedule mock interview session and review documents'
      },
      {
        id: '2',
        title: 'Review IELTS documents',
        studentName: 'Priya Adhikari',
        dueDate: '2025-01-29',
        priority: 'medium',
        type: 'document_review',
        description: 'Verify IELTS score validity and requirements'
      },
      {
        id: '3',
        title: 'Submit university application',
        studentName: 'Amit Gurung',
        dueDate: '2025-01-30',
        priority: 'high',
        type: 'application_submission',
        description: 'Final review and submission to University of Melbourne'
      },
      {
        id: '4',
        title: 'Schedule counseling session',
        studentName: 'Sita Rai',
        dueDate: '2025-01-31',
        priority: 'low',
        type: 'counseling',
        description: 'Initial consultation for country and course selection'
      }
    ] as UpcomingTask[]
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'student':
        return <Users className="w-4 h-4 text-blue-500" />;
      case 'visa':
        return <Plane className="w-4 h-4 text-green-500" />;
      case 'application':
        return <GraduationCap className="w-4 h-4 text-purple-500" />;
      case 'lead':
        return <TrendingUp className="w-4 h-4 text-yellow-500" />;
      case 'payment':
        return <DollarSign className="w-4 h-4 text-green-600" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'visa_prep':
        return <Plane className="w-4 h-4 text-blue-500" />;
      case 'document_review':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'application_submission':
        return <GraduationCap className="w-4 h-4 text-purple-500" />;
      case 'counseling':
        return <MessageCircle className="w-4 h-4 text-orange-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  if (metricsLoading) {
    return <div className="flex items-center justify-center h-64">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="conversion">Demo Flow</TabsTrigger>
          <TabsTrigger value="leads">Lead Pipeline</TabsTrigger>
          <TabsTrigger value="students">Student Journey</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics?.totalStudents}</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Applications</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics?.activeApplications}</div>
                <p className="text-xs text-muted-foreground">
                  +8% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatNPRCompact(metrics?.monthlyRevenue || 0)}</div>
                <p className="text-xs text-muted-foreground">
                  +15% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Visa Success Rate</CardTitle>
                <Plane className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics?.visaSuccessRate}%</div>
                <p className="text-xs text-muted-foreground">
                  +3% from last month
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Recent Activities</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activities?.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.message}
                        </p>
                        {activity.studentName && (
                          <p className="text-xs text-gray-500">
                            Student: {activity.studentName}
                          </p>
                        )}
                        <p className="text-xs text-gray-400">
                          {formatNepalDate(activity.timestamp)}
                        </p>
                      </div>
                      <Badge className={getPriorityColor(activity.priority)}>
                        {activity.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Tasks</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTasks?.slice(0, 4).map((task) => (
                    <div key={task.id} className="flex items-start space-x-3">
                      {getTaskTypeIcon(task.type)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          Student: {task.studentName}
                        </p>
                        <p className="text-xs text-gray-400">
                          Due: {formatNepalDate(task.dueDate)}
                        </p>
                      </div>
                      <Badge className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Lead Conversion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Conversion Rate</span>
                    <span>{metrics?.conversionRate}%</span>
                  </div>
                  <Progress value={metrics?.conversionRate} className="h-2" />
                  <p className="text-xs text-gray-500">
                    {metrics?.totalLeads} active leads in pipeline
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Task Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Pending Tasks</span>
                    <span>{metrics?.pendingTasks}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Due Today</span>
                    <span className="text-red-600">{metrics?.upcomingDeadlines}</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    View All Tasks
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Visa Success Rate</span>
                    <span className="text-green-600">{metrics?.visaSuccessRate}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Monthly Growth</span>
                    <span className="text-blue-600">+15%</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conversion">
          <DemoToConversionFlow
            onStageClick={(stageId) => {
              console.log('Viewing stage:', stageId);
              // Handle stage details
            }}
          />
        </TabsContent>

        <TabsContent value="leads">
          <LeadConversionPipeline
            onConvertToStudent={(leadId) => {
              console.log('Converting lead to student:', leadId);
              // Handle conversion
            }}
          />
        </TabsContent>

        <TabsContent value="students">
          {selectedStudentId ? (
            <StudentJourneyTracker
              studentId={selectedStudentId}
              studentName="Rajesh Sharma"
              currentStatus="document_collection"
              assignedConsultant="Consultant A"
              targetCountry="Japan"
              courseLevel="Bachelor"
              expectedDeparture="2025-08-15"
              totalBudget={2500000}
              paidAmount={500000}
              onUpdateStep={(stepId, notes) => {
                console.log('Updating step:', stepId, notes);
              }}
              onAdvanceStep={(stepId) => {
                console.log('Advancing step:', stepId);
              }}
            />
          ) : (
            <Card>
              <CardContent className="py-12">
                <div className="text-center">
                  <Users className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Select a Student</h3>
                  <p className="mt-1 text-sm text-gray-500">Choose a student to view their journey tracker.</p>
                  <Button 
                    className="mt-4" 
                    onClick={() => setSelectedStudentId('sample-student-id')}
                  >
                    View Sample Student Journey
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Destination Country Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { country: 'Japan', percentage: 35, students: 44 },
                    { country: 'Canada', percentage: 25, students: 32 },
                    { country: 'Australia', percentage: 20, students: 25 },
                    { country: 'Korea', percentage: 12, students: 15 },
                    { country: 'USA', percentage: 8, students: 11 }
                  ].map((item) => (
                    <div key={item.country} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.country}</span>
                        <span>{item.students} students ({item.percentage}%)</span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">92%</div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">47</div>
                      <div className="text-sm text-gray-600">New Students</div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-600 mb-2">Revenue Breakdown:</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Consultation Fees</span>
                        <span>{formatNPRCompact(750000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Application Fees</span>
                        <span>{formatNPRCompact(980000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Commission</span>
                        <span>{formatNPRCompact(1020000)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}