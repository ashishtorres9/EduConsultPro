import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Play, Square, Clock, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export function TimeTrackingWidget() {
  const [isTracking, setIsTracking] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const { toast } = useToast();

  const { data: timeEntries } = useQuery({
    queryKey: ["/api/time-entries"],
  });

  const createTimeEntryMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/time-entries", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/time-entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "Time entry logged",
        description: "Your time has been successfully recorded.",
      });
    },
  });

  // Calculate today's total time
  const today = new Date().toDateString();
  const todayEntries = timeEntries?.filter((entry: any) => 
    new Date(entry.date).toDateString() === today
  ) || [];
  
  const todayHours = todayEntries.reduce((total: number, entry: any) => 
    total + parseFloat(entry.hours.toString()), 0
  );

  const formatTime = (hours: number) => {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}h ${minutes}m`;
  };

  const handleStartTimer = () => {
    setIsTracking(true);
    setStartTime(new Date());
    toast({
      title: "Timer started",
      description: "Time tracking has begun.",
    });
  };

  const handleStopTimer = () => {
    if (startTime) {
      const endTime = new Date();
      const hours = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);
      
      createTimeEntryMutation.mutate({
        hours: Math.round(hours * 100) / 100,
        description: "Work session",
        date: new Date().toISOString().split('T')[0],
      });
    }
    
    setIsTracking(false);
    setStartTime(null);
  };

  return (
    <div className="cmst-card">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Time Tracking</h3>
            <p className="text-sm text-slate-500 mt-1">Track your working hours</p>
          </div>
          <Clock className="h-6 w-6 text-blue-600" />
        </div>
      </div>

      <div className="p-6">
        {/* Timer Controls */}
        <div className="text-center mb-6">
          <div className="mb-4">
            {isTracking ? (
              <div className="text-2xl font-bold text-blue-600">
                Timer Running
              </div>
            ) : (
              <div className="text-2xl font-bold text-slate-900">
                Ready to Track
              </div>
            )}
          </div>
          
          <Button
            onClick={isTracking ? handleStopTimer : handleStartTimer}
            disabled={createTimeEntryMutation.isPending}
            className={isTracking 
              ? "bg-red-600 hover:bg-red-700 text-white" 
              : "cmst-button-primary"
            }
            size="lg"
          >
            {isTracking ? (
              <>
                <Square className="h-5 w-5 mr-2" />
                Stop Timer
              </>
            ) : (
              <>
                <Play className="h-5 w-5 mr-2" />
                Start Timer
              </>
            )}
          </Button>
        </div>

        {/* Today's Stats */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Today's Total</p>
                <p className="text-2xl font-bold text-slate-900">{formatTime(todayHours)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">This Week</p>
              <p className="font-semibold text-slate-900">{formatTime(todayHours * 5)}</p>
            </div>
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">This Month</p>
              <p className="font-semibold text-slate-900">{formatTime(todayHours * 22)}</p>
            </div>
          </div>
        </div>

        {/* Recent Entries */}
        {todayEntries.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Recent Entries</h4>
            <div className="space-y-2">
              {todayEntries.slice(0, 3).map((entry: any) => (
                <div key={entry.id} className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">{entry.description}</span>
                  <span className="font-medium text-slate-900">{formatTime(entry.hours)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}