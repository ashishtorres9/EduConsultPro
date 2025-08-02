import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, TrendingDown, Users, DollarSign, MapPin, 
  CheckCircle, Calendar, Award, Home, Search, 
  BarChart3, FileText, MessageCircle, Menu
} from "lucide-react";
import { formatDate } from "@/utils/formatDate";
import { formatNPR, formatNPRCompact, formatPercentage, formatForeignCurrency } from "@/utils/format";
import { EXCHANGE_RATES } from "@/utils/constants";

// Types for Nepal dashboard data
interface NepalDashboardStats {
  monthlyEnrollmentTrend: number;
  totalRevenueNPR: number;
  totalRevenueUSD: number;
  totalCommission: number;
  topDestinationCountries: { country: string; percentage: number; students: number }[];
  visaSuccessRate: number;
  activeApplications: number;
  agentPerformance: { name: string; studentsEnrolled: number; revenue: number; avatar: string }[];
  commissionTracking: { agent: string; amount: number; status: string; date: string }[];
  upcomingPayouts: { agent: string; amount: number; date: string }[];
}

export default function MobileDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [selectedCountry, setSelectedCountry] = useState("all");

  // Fetch Nepal dashboard data
  const { data: stats, isLoading } = useQuery<NepalDashboardStats>({
    queryKey: ["/api/nepal-dashboard", selectedPeriod, selectedCountry],
    placeholderData: {
      monthlyEnrollmentTrend: 15,
      totalRevenueNPR: 2750000,
      totalRevenueUSD: 25000,
      totalCommission: 275000,
      topDestinationCountries: [
        { country: "Australia", percentage: 35, students: 18 },
        { country: "Canada", percentage: 28, students: 14 },
        { country: "Japan", percentage: 21, students: 11 },
        { country: "Korea", percentage: 16, students: 8 }
      ],
      visaSuccessRate: 85,
      activeApplications: 24,
      agentPerformance: [
        { name: "Agent Aarav", studentsEnrolled: 12, revenue: 850000, avatar: "/avatars/aarav.jpg" },
        { name: "Agent Siya", studentsEnrolled: 9, revenue: 720000, avatar: "/avatars/siya.jpg" },
        { name: "Agent Veer", studentsEnrolled: 7, revenue: 580000, avatar: "/avatars/veer.jpg" }
      ],
      commissionTracking: [
        { agent: "Agent Aarav", amount: 95000, status: "Receipt", date: "2025-01-25" },
        { agent: "Curtin University", amount: 85000, status: "Receipt", date: "2025-01-24" },
        { agent: "Agent Veer", amount: 72000, status: "Receipt", date: "2025-01-23" }
      ],
      upcomingPayouts: [
        { agent: "Agent Aarav", amount: 125000, date: "2025-02-15" },
        { agent: "Agent Siya", amount: 98000, date: "2025-02-15" },
        { agent: "Agent Veer", amount: 87000, date: "2025-02-15" }
      ]
    }
  });

  if (isLoading || !stats) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Mobile Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <Menu className="h-6 w-6 text-gray-600" />
          <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
          <div className="w-6" />
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Overview Section */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Overview</h2>
          
          {/* Monthly Enrollment Trend */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Monthly Enrollment Trend</span>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-gray-900">+{stats.monthlyEnrollmentTrend}%</div>
              <div className="text-xs text-green-600 mt-1">This month +5%</div>
              
              {/* Simple trend line visualization */}
              <div className="mt-4 h-16 flex items-end space-x-1">
                {Array.from({ length: 12 }, (_, i) => (
                  <div
                    key={i}
                    className="bg-blue-100 rounded-t flex-1"
                    style={{ height: `${Math.random() * 60 + 20}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Metrics */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-gray-600 mb-1">Total Revenue (NPR)</div>
                <div className="text-xl font-bold">{formatNPRCompact(stats.totalRevenueNPR)}</div>
                <div className="text-xs text-green-600">+10%</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-gray-600 mb-1">Total Commission (NPR)</div>
                <div className="text-xl font-bold">{formatNPRCompact(stats.totalCommission)}</div>
                <div className="text-xs text-green-600">+8%</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-gray-600 mb-1">Top Destination Countries</div>
                <div className="text-xl font-bold">{stats.topDestinationCountries[0].country}</div>
                <div className="text-xs text-blue-600">{stats.topDestinationCountries[0].percentage}%</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-gray-600 mb-1">Visa Success Rate</div>
                <div className="text-xl font-bold">{stats.visaSuccessRate}%</div>
                <div className="text-xs text-green-600">+2%</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Agent Performance Leaderboard */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Agent Performance Leaderboard</h2>
            <div className="flex space-x-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-24 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger className="w-24 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="japan">Japan</SelectItem>
                  <SelectItem value="canada">Canada</SelectItem>
                  <SelectItem value="australia">Australia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              {stats.agentPerformance.map((agent, index) => (
                <div key={agent.name} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {agent.name.split(' ')[1]?.[0] || 'A'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-sm">{agent.name}</div>
                      <div className="text-xs text-gray-500">{agent.studentsEnrolled} applications</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{formatNPRCompact(agent.revenue)}</div>
                    <Badge variant="secondary" className="text-xs">#{index + 1}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Commission Tracking */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Commission Tracking</h2>
          <Card>
            <CardContent className="p-0">
              {stats.commissionTracking.map((commission, index) => (
                <div key={index} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                  <div>
                    <div className="font-medium text-sm">{commission.agent}</div>
                    <div className="text-xs text-gray-500">
                      Last Commission Earned: {formatNPR(commission.amount)}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">{commission.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Payout Scheduling */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Payout Scheduling</h2>
          <Card>
            <CardContent className="p-0">
              {stats.upcomingPayouts.map((payout, index) => (
                <div key={index} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                  <div>
                    <div className="font-medium text-sm">{payout.agent}</div>
                    <div className="text-xs text-gray-500">Next Payout Date</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm">{formatNPRCompact(payout.amount)}</div>
                    <div className="text-xs text-blue-600">{formatDate(new Date(payout.date))}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Commission Payouts Summary */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Commission Payouts</h2>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600">July 2024</div>
                  <div className="text-lg font-bold">{formatNPRCompact(195000)}</div>
                  <div className="text-xs text-gray-500">Total Commission Processed</div>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-around">
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <Home className="h-4 w-4" />
            <span className="text-xs">Dashboard</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <Search className="h-4 w-4" />
            <span className="text-xs">Search</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <BarChart3 className="h-4 w-4" />
            <span className="text-xs">Analytics</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <FileText className="h-4 w-4" />
            <span className="text-xs">Reports</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <MessageCircle className="h-4 w-4" />
            <span className="text-xs">Messages</span>
          </Button>
        </div>
      </div>
    </div>
  );
}