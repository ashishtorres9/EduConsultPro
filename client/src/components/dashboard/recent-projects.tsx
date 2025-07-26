import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Plus, ArrowRight, Clock } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export function RecentPrograms() {
  const { data: recentPrograms, isLoading } = useQuery({
    queryKey: ["/api/projects"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "on_hold":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatStatus = (status: string) => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (isLoading) {
    return (
      <div className="cmst-card">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cmst-card">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Recent Programs</h3>
            <p className="text-sm text-slate-500 mt-1">Latest education programs</p>
          </div>
          <Link href="/projects">
            <Button size="sm" className="cmst-button-primary">
              <Plus className="h-4 w-4 mr-2" />
              New Program
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-6">
        {!recentPrograms || recentPrograms.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-slate-900 mb-2">No programs yet</h4>
            <p className="text-slate-500 mb-4">Get started by creating a new academic program.</p>
            <Link href="/projects">
              <Button className="cmst-button-primary">
                <Plus className="h-4 w-4 mr-2" />
                Create Program
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPrograms.slice(0, 5).map((program: any) => (
              <div key={program.id} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-blue-200 hover:shadow-sm transition-all duration-200">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{program.name}</h4>
                    <p className="text-sm text-slate-500">Program ID: {program.id.slice(0, 8)}</p>
                    <div className="flex items-center mt-2 space-x-4">
                      <Badge className={getStatusColor(program.status)}>
                        {formatStatus(program.status)}
                      </Badge>
                      {program.endDate && (
                        <div className="flex items-center text-sm text-slate-500">
                          <Clock className="h-3 w-3 mr-1" />
                          Due: {new Date(program.endDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
            ))}
          </div>
        )}

        {recentPrograms && recentPrograms.length > 5 && (
          <div className="mt-6 text-center">
            <Link href="/projects">
              <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                View All Programs
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}