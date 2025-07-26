import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Square, Plus, Clock, Calendar, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

export default function TimeTracking() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [timeEntryData, setTimeEntryData] = useState({
    description: "",
    projectId: "",
    taskId: "",
    hours: "",
    date: new Date().toISOString().split('T')[0],
    billable: true,
  });

  const { toast } = useToast();

  const { data: timeEntries, isLoading: timeEntriesLoading } = useQuery({
    queryKey: ["/api/time-entries"],
  });

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
  });

  const { data: tasks } = useQuery({
    queryKey: ["/api/tasks"],
  });

  const createTimeEntryMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/time-entries", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/time-entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      setIsDialogOpen(false);
      setTimeEntryData({
        description: "",
        projectId: "",
        taskId: "",
        hours: "",
        date: new Date().toISOString().split('T')[0],
        billable: true,
      });
      toast({
        title: "Time entry logged",
        description: "Your time has been successfully recorded.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to log time entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTimeEntryMutation.mutate({
      ...timeEntryData,
      hours: parseFloat(timeEntryData.hours),
      date: new Date(timeEntryData.date).toISOString(),
    });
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
    
    createTimeEntryMutation.mutate({
      description: "Timer session",
      hours: parseFloat(hours.toFixed(2)),
      date: new Date().toISOString(),
      billable: true,
    });
    
    setIsTracking(false);
    setStartTime(null);
  };

  const formatTime = (hours: number) => {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}h ${minutes}m`;
  };

  const getProjectName = (projectId: string) => {
    const project = projects?.find((p: any) => p.id === projectId);
    return project ? project.name : "No Project";
  };

  const getTaskName = (taskId: string) => {
    const task = tasks?.find((t: any) => t.id === taskId);
    return task ? task.title : "No Task";
  };

  // Calculate statistics
  const today = new Date().toDateString();
  const thisWeek = new Date();
  thisWeek.setDate(thisWeek.getDate() - 7);
  
  const todayEntries = timeEntries?.filter((entry: any) => 
    new Date(entry.date).toDateString() === today
  ) || [];
  
  const weekEntries = timeEntries?.filter((entry: any) => 
    new Date(entry.date) >= thisWeek
  ) || [];
  
  const todayHours = todayEntries.reduce((total: number, entry: any) => 
    total + parseFloat(entry.hours.toString()), 0
  );
  
  const weekHours = weekEntries.reduce((total: number, entry: any) => 
    total + parseFloat(entry.hours.toString()), 0
  );

  if (timeEntriesLoading) {
    return (
      <MainLayout title="Time Tracking">
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Time Tracking">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Time Tracking</h2>
            <p className="text-gray-600">Track time spent on projects and tasks</p>
          </div>
          <div className="flex space-x-2">
            <Button 
              onClick={isTracking ? handleStopTimer : handleStartTimer}
              className={isTracking ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}
              disabled={createTimeEntryMutation.isPending}
            >
              {isTracking ? (
                <>
                  <Square className="w-4 h-4 mr-2" />
                  Stop Timer
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Timer
                </>
              )}
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary-dark">
                  <Plus className="w-4 h-4 mr-2" />
                  Log Time
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Log Time Entry</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={timeEntryData.description}
                      onChange={(e) => setTimeEntryData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="What did you work on?"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="project">Project (Optional)</Label>
                      <Select value={timeEntryData.projectId} onValueChange={(value) => setTimeEntryData(prev => ({ ...prev, projectId: value || "" }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select project" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">No Project</SelectItem>
                          {projects?.map((project: any) => (
                            <SelectItem key={project.id} value={project.id}>
                              {project.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="task">Task (Optional)</Label>
                      <Select value={timeEntryData.taskId} onValueChange={(value) => setTimeEntryData(prev => ({ ...prev, taskId: value || "" }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select task" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">No Task</SelectItem>
                          {tasks?.filter((task: any) => !timeEntryData.projectId || task.projectId === timeEntryData.projectId).map((task: any) => (
                            <SelectItem key={task.id} value={task.id}>
                              {task.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="hours">Hours</Label>
                      <Input
                        id="hours"
                        type="number"
                        step="0.25"
                        min="0"
                        value={timeEntryData.hours}
                        onChange={(e) => setTimeEntryData(prev => ({ ...prev, hours: e.target.value }))}
                        placeholder="2.5"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={timeEntryData.date}
                        onChange={(e) => setTimeEntryData(prev => ({ ...prev, date: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="billable"
                      checked={timeEntryData.billable}
                      onChange={(e) => setTimeEntryData(prev => ({ ...prev, billable: e.target.checked }))}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <Label htmlFor="billable">Billable</Label>
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createTimeEntryMutation.isPending}>
                      {createTimeEntryMutation.isPending ? "Logging..." : "Log Time"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Time Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Today</p>
                  <p className="text-3xl font-bold text-gray-900">{formatTime(todayHours)}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">This Week</p>
                  <p className="text-3xl font-bold text-gray-900">{formatTime(weekHours)}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Entries</p>
                  <p className="text-3xl font-bold text-gray-900">{timeEntries?.length || 0}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Time Entries */}
        <Card>
          <CardHeader>
            <CardTitle>Time Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All Entries</TabsTrigger>
                <TabsTrigger value="today">Today</TabsTrigger>
                <TabsTrigger value="week">This Week</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                {!timeEntries || timeEntries.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No time entries</h3>
                    <p className="mt-1 text-sm text-gray-500">Start tracking time to see your entries here.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead>Project</TableHead>
                        <TableHead>Task</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {timeEntries.map((entry: any) => (
                        <TableRow key={entry.id}>
                          <TableCell className="font-medium">{entry.description}</TableCell>
                          <TableCell>{entry.projectId ? getProjectName(entry.projectId) : "-"}</TableCell>
                          <TableCell>{entry.taskId ? getTaskName(entry.taskId) : "-"}</TableCell>
                          <TableCell>{formatTime(parseFloat(entry.hours.toString()))}</TableCell>
                          <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge variant={entry.billable ? "default" : "secondary"}>
                              {entry.billable ? "Billable" : "Non-billable"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </TabsContent>
              
              <TabsContent value="today" className="mt-6">
                {todayEntries.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No entries today</h3>
                    <p className="mt-1 text-sm text-gray-500">Log your first time entry for today.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead>Project</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {todayEntries.map((entry: any) => (
                        <TableRow key={entry.id}>
                          <TableCell className="font-medium">{entry.description}</TableCell>
                          <TableCell>{entry.projectId ? getProjectName(entry.projectId) : "-"}</TableCell>
                          <TableCell>{formatTime(parseFloat(entry.hours.toString()))}</TableCell>
                          <TableCell>
                            <Badge variant={entry.billable ? "default" : "secondary"}>
                              {entry.billable ? "Billable" : "Non-billable"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </TabsContent>
              
              <TabsContent value="week" className="mt-6">
                {weekEntries.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No entries this week</h3>
                    <p className="mt-1 text-sm text-gray-500">Start tracking time to build your weekly timesheet.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead>Project</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {weekEntries.map((entry: any) => (
                        <TableRow key={entry.id}>
                          <TableCell className="font-medium">{entry.description}</TableCell>
                          <TableCell>{entry.projectId ? getProjectName(entry.projectId) : "-"}</TableCell>
                          <TableCell>{formatTime(parseFloat(entry.hours.toString()))}</TableCell>
                          <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge variant={entry.billable ? "default" : "secondary"}>
                              {entry.billable ? "Billable" : "Non-billable"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
