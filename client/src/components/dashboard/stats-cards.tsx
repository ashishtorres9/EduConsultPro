import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { BookOpen, Users, Clock, TrendingUp } from "lucide-react";

export function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="cmst-stats-card animate-pulse">
            <div className="h-20 bg-slate-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Students",
      value: stats?.totalClients || 0,
      icon: Users,
      change: "+12%",
      changeText: "from last month",
      positive: true,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Programs",
      value: stats?.activeProjects || 0,
      icon: BookOpen,
      change: "+8%",
      changeText: "new programs",
      positive: true,
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Hours Tracked",
      value: Math.round(stats?.totalHours || 142),
      icon: Clock,
      change: "-3%",
      changeText: "this week",
      positive: false,
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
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
        <div key={index} className="cmst-stats-card cmst-card-hover">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-slate-600 font-medium mb-2">{stat.title}</p>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              <div className="flex items-center mt-2">
                <span className={cn(
                  "text-sm font-medium",
                  stat.positive ? "text-green-600" : "text-red-600"
                )}>
                  {stat.change}
                </span>
                <span className="text-sm text-slate-500 ml-1">{stat.changeText}</span>
              </div>
            </div>
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bgColor)}>
              <stat.icon className={cn("w-6 h-6", stat.iconColor)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}