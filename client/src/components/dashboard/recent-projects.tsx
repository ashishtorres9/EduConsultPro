import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";
import { Link } from "wouter";

export function RecentPrograms() {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["/api/projects"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_progress":
        return "bg-green-100 text-green-700";
      case "review":
        return "bg-orange-100 text-orange-700";
      case "not_started":
        return "bg-gray-100 text-gray-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatStatus = (status: string) => {
    return status.split("_").map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Programs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse py-3 border-b border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const recentPrograms = projects?.slice(0, 3) || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Programs</CardTitle>
          <Link href="/projects">
            <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700">
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {recentPrograms.length === 0 ? (
          <div className="text-center py-8">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No programs</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating a new academic program.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPrograms.map((program: any) => (
              <div key={program.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{program.name}</p>
                    <p className="text-sm text-gray-600">Program ID: {program.id.slice(0, 8)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={getStatusColor(program.status)}>
                    {formatStatus(program.status)}
                  </Badge>
                  <p className="text-sm text-gray-600 mt-1">
                    {program.endDate ? `Due: ${new Date(program.endDate).toLocaleDateString()}` : "No due date"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
