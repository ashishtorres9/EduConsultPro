import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { formatNepalDate, formatNPR } from '@/utils/format';
import {
  Play,
  UserPlus,
  MessageCircle,
  GraduationCap,
  FileText,
  Plane,
  CheckCircle,
  ArrowRight,
  Users,
  Target,
  Trophy,
  Clock
} from 'lucide-react';

interface ConversionStage {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'active' | 'pending';
  duration: string;
  metrics: {
    count: number;
    conversionRate?: number;
    revenue?: number;
  };
  keyActions: string[];
}

interface DemoToConversionFlowProps {
  onStageClick: (stageId: string) => void;
}

export function DemoToConversionFlow({ onStageClick }: DemoToConversionFlowProps) {
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const conversionStages: ConversionStage[] = [
    {
      id: 'demo_request',
      title: 'Demo Request',
      description: 'Landing page inquiries from potential consultancies',
      status: 'completed',
      duration: 'Immediate',
      metrics: {
        count: 45,
        conversionRate: 78
      },
      keyActions: [
        'Business information capture',
        'Contact details verification',
        'Initial needs assessment',
        'Demo scheduling'
      ]
    },
    {
      id: 'demo_provision',
      title: 'Demo Provision',
      description: 'Platform access provided with demo credentials',
      status: 'completed',
      duration: '1-2 hours',
      metrics: {
        count: 35,
        conversionRate: 89
      },
      keyActions: [
        'Demo account creation',
        'Feature walkthrough',
        'Sample data population',
        'Initial training session'
      ]
    },
    {
      id: 'platform_exploration',
      title: 'Platform Exploration',
      description: 'Consultancies explore features and workflow',
      status: 'active',
      duration: '3-7 days',
      metrics: {
        count: 31,
        conversionRate: 72
      },
      keyActions: [
        'Student management testing',
        'Lead tracking evaluation',
        'Document workflow testing',
        'AI features exploration'
      ]
    },
    {
      id: 'sales_discussion',
      title: 'Sales Discussion',
      description: 'Pricing negotiation and customization requirements',
      status: 'active',
      duration: '1-2 weeks',
      metrics: {
        count: 22,
        conversionRate: 68
      },
      keyActions: [
        'Requirements gathering',
        'Custom pricing proposal',
        'Integration planning',
        'Contract negotiation'
      ]
    },
    {
      id: 'onboarding',
      title: 'Client Onboarding',
      description: 'Full platform setup and team training',
      status: 'pending',
      duration: '2-3 weeks',
      metrics: {
        count: 15,
        conversionRate: 95,
        revenue: 8500000
      },
      keyActions: [
        'Production environment setup',
        'Data migration assistance',
        'Team training sessions',
        'Workflow customization'
      ]
    },
    {
      id: 'active_usage',
      title: 'Active Usage',
      description: 'Daily operations and student management',
      status: 'pending',
      duration: 'Ongoing',
      metrics: {
        count: 12,
        revenue: 15600000
      },
      keyActions: [
        'Student registration',
        'Lead management',
        'Application processing',
        'Success tracking'
      ]
    }
  ];

  const getStageIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'active':
        return <Clock className="w-6 h-6 text-blue-600" />;
      default:
        return <div className="w-6 h-6 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'active':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalPotentialRevenue = conversionStages
    .filter(stage => stage.metrics.revenue)
    .reduce((sum, stage) => sum + (stage.metrics.revenue || 0), 0);

  const overallConversionRate = Math.round(
    (conversionStages[conversionStages.length - 1].metrics.count / conversionStages[0].metrics.count) * 100
  );

  return (
    <div className="space-y-6">
      {/* Overview Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Demo to Conversion Pipeline Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{conversionStages[0].metrics.count}</div>
              <div className="text-sm text-gray-600">Total Demo Requests</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{conversionStages[conversionStages.length - 1].metrics.count}</div>
              <div className="text-sm text-gray-600">Active Clients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{overallConversionRate}%</div>
              <div className="text-sm text-gray-600">Overall Conversion</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{formatNPR(totalPotentialRevenue, false)}</div>
              <div className="text-sm text-gray-600">Monthly Revenue (NPR)</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Conversion Flow */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Flow Stages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {conversionStages.map((stage, index) => (
              <div key={stage.id} className="relative">
                <div className="flex items-start space-x-4">
                  {/* Stage Icon */}
                  <div className="flex flex-col items-center">
                    {getStageIcon(stage.status)}
                    {index < conversionStages.length - 1 && (
                      <div className="w-0.5 h-12 bg-gray-200 mt-2"></div>
                    )}
                  </div>

                  {/* Stage Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{stage.title}</h4>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(stage.status)}>
                          {stage.status}
                        </Badge>
                        <span className="text-sm text-gray-500">{stage.duration}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{stage.description}</p>

                    {/* Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-lg font-bold text-gray-900">{stage.metrics.count}</div>
                        <div className="text-xs text-gray-600">Count</div>
                      </div>
                      
                      {stage.metrics.conversionRate && (
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <div className="text-lg font-bold text-blue-600">{stage.metrics.conversionRate}%</div>
                          <div className="text-xs text-gray-600">Conversion Rate</div>
                        </div>
                      )}
                      
                      {stage.metrics.revenue && (
                        <div className="bg-green-50 p-3 rounded-lg">
                          <div className="text-lg font-bold text-green-600">{formatNPR(stage.metrics.revenue, false)}</div>
                          <div className="text-xs text-gray-600">Revenue (NPR)</div>
                        </div>
                      )}
                    </div>

                    {/* Key Actions */}
                    <div className="mb-4">
                      <p className="text-xs font-medium text-gray-700 mb-2">Key Actions:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {stage.keyActions.map((action, i) => (
                          <div key={i} className="flex items-center space-x-2 text-xs text-gray-600">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stage Actions */}
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedStage(stage.id);
                          onStageClick(stage.id);
                        }}
                      >
                        View Details
                      </Button>
                      
                      {stage.status === 'active' && (
                        <Button size="sm">
                          Manage Stage
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Conversion Rate Indicator */}
                {index < conversionStages.length - 1 && stage.metrics.conversionRate && (
                  <div className="ml-8 mt-2 mb-4">
                    <div className="flex items-center space-x-2 text-xs text-gray-600">
                      <ArrowRight className="w-3 h-3" />
                      <span>{stage.metrics.conversionRate}% convert to next stage</span>
                    </div>
                    <Progress value={stage.metrics.conversionRate} className="h-1 w-32" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stage Detail Modal */}
      {selectedStage && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                Stage Details: {conversionStages.find(s => s.id === selectedStage)?.title}
              </CardTitle>
              <Button variant="outline" size="sm" onClick={() => setSelectedStage(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Performance Metrics</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {conversionStages.find(s => s.id === selectedStage)?.metrics.count}
                    </div>
                    <div className="text-sm text-gray-600">Current Count</div>
                  </div>
                  
                  {conversionStages.find(s => s.id === selectedStage)?.metrics.conversionRate && (
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {conversionStages.find(s => s.id === selectedStage)?.metrics.conversionRate}%
                      </div>
                      <div className="text-sm text-gray-600">Conversion Rate</div>
                    </div>
                  )}
                  
                  {conversionStages.find(s => s.id === selectedStage)?.metrics.revenue && (
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {formatNPR(conversionStages.find(s => s.id === selectedStage)?.metrics.revenue || 0, false)}
                      </div>
                      <div className="text-sm text-gray-600">Monthly Revenue</div>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-2">Optimization Opportunities</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span>Implement automated follow-up sequences</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span>Enhance demo experience with personalized content</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span>Create stage-specific engagement campaigns</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}