import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Clock, TrendingUp } from "lucide-react";

export function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-20 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: "Active Programs",
      value: stats?.activeProjects || 0,
      icon: BookOpen,
      change: "+8%",
      changeText: "from last month",
      positive: true,
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Total Students",
      value: stats?.totalClients || 0,
      icon: Users,
      change: "+15%",
      changeText: "from last month",
      positive: true,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Consultation Hours",
      value: stats?.hoursThisMonth || 0,
      icon: Clock,
      change: "-3%",
      changeText: "from last month",
      positive: false,
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600",
    },
    {
      title: "Success Rate",
      value: `${Math.round((stats?.revenue || 48200) / 1000)}%`,
      icon: TrendingUp,
      change: "+22%",
      changeText: "admission success",
      positive: true,
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <Card key={index} className="shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`${stat.iconColor} text-xl w-6 h-6`} />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-orange-500'}`}>
                {stat.change}
              </span>
              <span className="text-gray-600 text-sm ml-2">{stat.changeText}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
