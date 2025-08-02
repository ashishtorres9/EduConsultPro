import { useState } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { SynchronizedDashboard } from '@/components/workflow/synchronized-dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Workflow, 
  Users, 
  TrendingUp, 
  Calendar,
  Bell,
  Settings,
  RefreshCw,
  Info
} from 'lucide-react';

export default function WorkflowDashboard() {
  const [lastSync, setLastSync] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API refresh
    setTimeout(() => {
      setLastSync(new Date());
      setIsRefreshing(false);
    }, 2000);
  };

  return (
    <MainLayout title="Synchronized Workflow Dashboard">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Workflow className="w-6 h-6 text-blue-600" />
              <span>Synchronized Workflow Dashboard</span>
            </h1>
            <p className="text-gray-600 mt-1">
              Complete consultancy operations from demo request to student departure
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="text-xs">
              Last synced: {lastSync.toLocaleTimeString()}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Workflow Information */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            This dashboard provides a synchronized view of your entire consultancy workflow, 
            from initial demo requests through complete student journey management. 
            All data updates in real-time across consultancy and student portals.
          </AlertDescription>
        </Alert>

        {/* Workflow Steps Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Nepal Education Consultancy Workflow</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">1</div>
                <div className="text-sm font-medium">Demo Request</div>
                <div className="text-xs text-gray-600">Landing page inquiry</div>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">2</div>
                <div className="text-sm font-medium">Lead Management</div>
                <div className="text-xs text-gray-600">Qualification & nurturing</div>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">3</div>
                <div className="text-sm font-medium">Student Journey</div>
                <div className="text-xs text-gray-600">Complete lifecycle tracking</div>
              </div>
              
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">4</div>
                <div className="text-sm font-medium">Success Metrics</div>
                <div className="text-xs text-gray-600">Analytics & reporting</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Synchronized Dashboard */}
        <SynchronizedDashboard />

        {/* Integration Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>System Integration Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-sm">Student Portal</div>
                  <div className="text-xs text-gray-600">Synchronized ✓</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-sm">AI Services</div>
                  <div className="text-xs text-gray-600">Active ✓</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-sm">Nepal SMS Gateway</div>
                  <div className="text-xs text-gray-600">Connected ✓</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-sm">Email Automation</div>
                  <div className="text-xs text-gray-600">Running ✓</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-sm">Document Management</div>
                  <div className="text-xs text-gray-600">Operational ✓</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-sm">WhatsApp Integration</div>
                  <div className="text-xs text-gray-600">Pending setup</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}