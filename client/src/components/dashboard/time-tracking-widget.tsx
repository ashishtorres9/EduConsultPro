import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Square } from "lucide-react";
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
    if (!startTime) return;
    
    const endTime = new Date();
    const hours = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);
    
    // For demo purposes, we'll create a basic time entry
    createTimeEntryMutation.mutate({
      description: "General work",
      hours: parseFloat(hours.toFixed(2)),
      date: new Date().toISOString(),
      billable: true,
    });
    
    setIsTracking(false);
    setStartTime(null);
  };

  // Get recent time entries for display
  const recentEntries = todayEntries.slice(0, 3);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Time Tracking</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-primary mb-2">
            {formatTime(todayHours)}
          </div>
          <p className="text-gray-600">Total time today</p>
        </div>
        
        {recentEntries.length > 0 && (
          <div className="space-y-4 mb-6">
            {recentEntries.map((entry: any, index: number) => (
              <div key={entry.id || index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-gray-700">{entry.description || "General work"}</span>
                </div>
                <span className="text-gray-600 font-medium">
                  {formatTime(parseFloat(entry.hours.toString()))}
                </span>
              </div>
            ))}
          </div>
        )}
        
        <Button 
          onClick={isTracking ? handleStopTimer : handleStartTimer}
          className="w-full bg-primary hover:bg-primary-dark"
          disabled={createTimeEntryMutation.isPending}
        >
          {isTracking ? (
            <>
              <Square className="mr-2 h-4 w-4" />
              Stop Timer
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Start Timer
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
