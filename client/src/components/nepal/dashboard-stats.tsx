import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { formatNPR, formatNPRCompact } from "@/utils/format";
import { 
  Users, 
  GraduationCap, 
  MapPin, 
  DollarSign, 
  Calendar,
  TrendingUp,
  Plane,
  FileText
} from "lucide-react";

interface DashboardStatsProps {
  data: {
    totalStudents: number;
    activeApplications: number;
    visaApprovals: number;
    monthlyRevenue: number;
    upcomingDeadlines: number;
    pendingDocuments: number;
    successRate: number;
    popularDestinations: Array<{ country: string; count: number; percentage: number }>;
  };
}

export function NepalDashboardStats({ data }: DashboardStatsProps) {
  const statCards = [
    {
      title: "Total Students",
      value: data.totalStudents,
      description: "Active student profiles",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Active Applications",
      value: data.activeApplications,
      description: "University applications in progress",
      icon: GraduationCap,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Visa Approvals",
      value: data.visaApprovals,
      description: "This month",
      icon: Plane,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Monthly Revenue",
      value: formatNPRCompact(data.monthlyRevenue),
      description: "Commission earned this month",
      icon: DollarSign,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Upcoming Deadlines",
      value: data.upcomingDeadlines,
      description: "Next 7 days",
      icon: Calendar,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "Pending Documents",
      value: data.pendingDocuments,
      description: "Requiring verification",
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Success Rate and Popular Destinations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visa Success Rate */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Visa Success Rate
            </CardTitle>
            <CardDescription>Overall approval rate for visa applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-green-600">{data.successRate}%</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Above Industry Average
                </Badge>
              </div>
              <Progress value={data.successRate} className="h-3" />
              <p className="text-sm text-muted-foreground">
                Success rate based on last 100 visa applications
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Popular Destinations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Popular Destinations
            </CardTitle>
            <CardDescription>Top countries chosen by Nepali students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.popularDestinations.map((destination, index) => (
                <div key={destination.country} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{destination.country}</span>
                      <Badge variant="outline" className="text-xs">
                        {destination.count} students
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {destination.percentage}%
                    </span>
                  </div>
                  <Progress value={destination.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions for Nepal Consultancy */}
      <Card>
        <CardHeader>
          <CardTitle>Nepal Education Consultancy Overview</CardTitle>
          <CardDescription>Key compliance and performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">MSD</div>
              <div className="text-sm text-muted-foreground">Licensed by Ministry of Social Development</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">2+</div>
              <div className="text-sm text-muted-foreground">Certified Counselors</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">50+</div>
              <div className="text-sm text-muted-foreground">Partner Universities</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">8</div>
              <div className="text-sm text-muted-foreground">Destination Countries</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}