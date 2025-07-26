import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Clock, 
  Mail, 
  AlertTriangle, 
  CheckCircle, 
  Calendar,
  Send,
  Bot,
  TrendingUp
} from 'lucide-react';
import { useMutation, useQuery } from '@tanstack/react-query';

interface DelayPrediction {
  riskLevel: 'low' | 'medium' | 'high';
  predictions: string[];
  recommendations: string[];
}

export function AutomationDashboard() {
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedNotificationType, setSelectedNotificationType] = useState('');
  const [predictionResult, setPredictionResult] = useState<DelayPrediction | null>(null);

  // Fetch students
  const { data: studentsData } = useQuery({
    queryKey: ['/api/students'],
    queryFn: async () => {
      const response = await fetch('/api/students');
      if (!response.ok) throw new Error('Failed to fetch students');
      return response.json();
    },
  });

  const students = studentsData?.students || [];

  // Delay prediction mutation
  const delayPredictionMutation = useMutation({
    mutationFn: async (studentId: string) => {
      const response = await fetch('/api/ai/predict-delays', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      });
      
      if (!response.ok) throw new Error('Failed to predict delays');
      return response.json() as Promise<DelayPrediction>;
    },
    onSuccess: (data) => {
      setPredictionResult(data);
    },
  });

  // Automation trigger mutations
  const deadlineCheckMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/automation/check-deadlines', { method: 'POST' });
      if (!response.ok) throw new Error('Failed to check deadlines');
      return response.json();
    },
  });

  const dailyAutomationMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/automation/run-daily', { method: 'POST' });
      if (!response.ok) throw new Error('Failed to run daily automation');
      return response.json();
    },
  });

  const testNotificationMutation = useMutation({
    mutationFn: async ({ type, studentId }: { type: string; studentId: string }) => {
      const response = await fetch('/api/automation/test-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, studentId }),
      });
      
      if (!response.ok) throw new Error('Failed to send test notification');
      return response.json();
    },
  });

  const handlePredictDelays = () => {
    if (selectedStudent) {
      delayPredictionMutation.mutate(selectedStudent);
    }
  };

  const handleSendTestNotification = () => {
    if (selectedStudent && selectedNotificationType) {
      testNotificationMutation.mutate({
        type: selectedNotificationType,
        studentId: selectedStudent
      });
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      {/* Automation Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Deadline Checker</p>
                <Button
                  size="sm"
                  onClick={() => deadlineCheckMutation.mutate()}
                  disabled={deadlineCheckMutation.isPending}
                  className="mt-2"
                >
                  {deadlineCheckMutation.isPending ? 'Checking...' : 'Run Check'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Bot className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm font-medium">Daily Automation</p>
                <Button
                  size="sm"
                  onClick={() => dailyAutomationMutation.mutate()}
                  disabled={dailyAutomationMutation.isPending}
                  className="mt-2"
                >
                  {dailyAutomationMutation.isPending ? 'Running...' : 'Run Daily'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-sm font-medium">Active Automations</p>
                <p className="text-2xl font-bold text-purple-600">4</p>
                <p className="text-xs text-gray-500">Email, SMS, Predictions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Mail className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-sm font-medium">Today's Notifications</p>
                <p className="text-2xl font-bold text-orange-600">12</p>
                <p className="text-xs text-gray-500">Sent automatically</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delay Prediction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Deadline Prediction Engine</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Select Student:</label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Choose student for delay analysis" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student: any) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.first_name} {student.last_name} - {student.current_status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handlePredictDelays}
              disabled={!selectedStudent || delayPredictionMutation.isPending}
              className="w-full"
            >
              {delayPredictionMutation.isPending ? 'Analyzing...' : 'Predict Potential Delays'}
            </Button>

            {predictionResult && (
              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center space-x-2">
                  <Badge variant={getRiskColor(predictionResult.riskLevel)}>
                    {predictionResult.riskLevel.toUpperCase()} RISK
                  </Badge>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Predictions:</h4>
                  <ul className="space-y-1">
                    {predictionResult.predictions.map((prediction, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{prediction}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Recommendations:</h4>
                  <ul className="space-y-1">
                    {predictionResult.recommendations.map((recommendation, index) => (
                      <li key={index} className="text-sm text-green-700 flex items-start space-x-2">
                        <CheckCircle className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Test Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Send className="h-5 w-5" />
              <span>Test Automation Features</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Select Student:</label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Choose student for test notification" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student: any) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.first_name} {student.last_name} - {student.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium">Notification Type:</label>
              <Select value={selectedNotificationType} onValueChange={setSelectedNotificationType}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Choose notification type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="document_reminder">Document Deadline Reminder</SelectItem>
                  <SelectItem value="visa_approval">Visa Approval Congratulations</SelectItem>
                  <SelectItem value="urgent_alert">Urgent Alert Notification</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleSendTestNotification}
              disabled={!selectedStudent || !selectedNotificationType || testNotificationMutation.isPending}
              className="w-full"
            >
              {testNotificationMutation.isPending ? 'Sending...' : 'Send Test Notification'}
            </Button>

            {testNotificationMutation.isSuccess && (
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">✅ Test notification sent successfully!</p>
              </div>
            )}

            <Separator />

            {/* Automation Statistics */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Today's Automation Stats:</h4>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Document Reminders</p>
                  <p className="font-semibold text-blue-600">8 sent</p>
                </div>
                <div>
                  <p className="text-gray-600">Visa Notifications</p>
                  <p className="font-semibold text-green-600">2 sent</p>
                </div>
                <div>
                  <p className="text-gray-600">Delay Alerts</p>
                  <p className="font-semibold text-orange-600">1 sent</p>
                </div>
                <div>
                  <p className="text-gray-600">AI Responses</p>
                  <p className="font-semibold text-purple-600">15 handled</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}