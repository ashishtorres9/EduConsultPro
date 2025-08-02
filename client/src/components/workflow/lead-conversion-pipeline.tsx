import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { formatNepalDate, formatNepalPhone } from '@/utils/format';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  TrendingUp,
  Users,
  MessageCircle,
  CheckCircle,
  Clock,
  AlertTriangle,
  Plus,
  Filter,
  Search,
  Eye,
  Edit
} from 'lucide-react';

interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  source: string;
  status: string;
  priority: string;
  preferredCountries: string[];
  courseLevel: string;
  budget: number;
  notes: string;
  assignedTo: string;
  createdAt: string;
  lastContactDate: string;
  nextFollowUpDate: string;
  conversionProbability: number;
}

interface LeadConversionPipelineProps {
  onConvertToStudent: (leadId: string) => void;
}

export function LeadConversionPipeline({ onConvertToStudent }: LeadConversionPipelineProps) {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSource, setFilterSource] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch leads data
  const { data: leads, isLoading } = useQuery({
    queryKey: ['/api/leads', filterStatus, filterSource],
    placeholderData: [
      {
        id: '1',
        firstName: 'Rajesh',
        lastName: 'Sharma',
        email: 'rajesh.sharma@gmail.com',
        phone: '+977-9801234567',
        source: 'facebook',
        status: 'new',
        priority: 'high',
        preferredCountries: ['Japan', 'Korea'],
        courseLevel: 'bachelor',
        budget: 2500000,
        notes: 'Interested in engineering programs. Has strong academic background.',
        assignedTo: 'Consultant A',
        createdAt: '2025-01-25',
        lastContactDate: '2025-01-25',
        nextFollowUpDate: '2025-01-27',
        conversionProbability: 85
      },
      {
        id: '2',
        firstName: 'Priya',
        lastName: 'Adhikari',
        email: 'priya.adhikari@email.com',
        phone: '+977-9812345678',
        source: 'website',
        status: 'contacted',
        priority: 'medium',
        preferredCountries: ['Canada', 'Australia'],
        courseLevel: 'master',
        budget: 3000000,
        notes: 'Looking for business programs. Available for counseling next week.',
        assignedTo: 'Consultant B',
        createdAt: '2025-01-23',
        lastContactDate: '2025-01-24',
        nextFollowUpDate: '2025-01-28',
        conversionProbability: 70
      },
      {
        id: '3',
        firstName: 'Amit',
        lastName: 'Gurung',
        email: 'amit.gurung@example.com',
        phone: '+977-9823456789',
        source: 'referral',
        status: 'qualified',
        priority: 'high',
        preferredCountries: ['USA', 'UK'],
        courseLevel: 'master',
        budget: 4000000,
        notes: 'Strong IELTS score. Ready to proceed with applications.',
        assignedTo: 'Consultant A',
        createdAt: '2025-01-20',
        lastContactDate: '2025-01-26',
        nextFollowUpDate: '2025-01-29',
        conversionProbability: 95
      }
    ] as Lead[]
  });

  // Lead status update mutation
  const updateLeadMutation = useMutation({
    mutationFn: async ({ leadId, updates }: { leadId: string; updates: Partial<Lead> }) => {
      return apiRequest('PATCH', `/api/leads/${leadId}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      toast({ title: 'Lead updated successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to update lead', variant: 'destructive' });
    }
  });

  // Convert lead to student mutation
  const convertToStudentMutation = useMutation({
    mutationFn: async (leadId: string) => {
      return apiRequest('POST', `/api/leads/${leadId}/convert`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      queryClient.invalidateQueries({ queryKey: ['/api/students'] });
      toast({ title: 'Lead converted to student successfully' });
      onConvertToStudent(selectedLead?.id || '');
    },
    onError: () => {
      toast({ title: 'Failed to convert lead', variant: 'destructive' });
    }
  });

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      new: 'bg-blue-100 text-blue-800',
      contacted: 'bg-yellow-100 text-yellow-800',
      qualified: 'bg-green-100 text-green-800',
      proposal_sent: 'bg-purple-100 text-purple-800',
      negotiating: 'bg-orange-100 text-orange-800',
      won: 'bg-green-200 text-green-900',
      lost: 'bg-red-100 text-red-800',
      nurturing: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const colors: { [key: string]: string } = {
      low: 'bg-gray-100 text-gray-600',
      medium: 'bg-yellow-100 text-yellow-700',
      high: 'bg-red-100 text-red-700',
      urgent: 'bg-red-200 text-red-900'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const filteredLeads = leads?.filter(lead => {
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    const matchesSource = filterSource === 'all' || lead.source === filterSource;
    const matchesSearch = searchTerm === '' || 
      lead.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSource && matchesSearch;
  }) || [];

  const conversionStats = {
    totalLeads: leads?.length || 0,
    newLeads: leads?.filter(l => l.status === 'new').length || 0,
    qualifiedLeads: leads?.filter(l => l.status === 'qualified').length || 0,
    conversionRate: leads?.length ? 
      Math.round((leads.filter(l => l.status === 'won').length / leads.length) * 100) : 0
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading leads...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Pipeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Lead Conversion Pipeline</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{conversionStats.totalLeads}</div>
              <div className="text-sm text-gray-600">Total Leads</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{conversionStats.newLeads}</div>
              <div className="text-sm text-gray-600">New Leads</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{conversionStats.qualifiedLeads}</div>
              <div className="text-sm text-gray-600">Qualified</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{conversionStats.conversionRate}%</div>
              <div className="text-sm text-gray-600">Conversion Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search leads by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="qualified">Qualified</SelectItem>
                <SelectItem value="proposal_sent">Proposal Sent</SelectItem>
                <SelectItem value="negotiating">Negotiating</SelectItem>
                <SelectItem value="won">Won</SelectItem>
                <SelectItem value="lost">Lost</SelectItem>
                <SelectItem value="nurturing">Nurturing</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSource} onValueChange={setFilterSource}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="website">Website</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="referral">Referral</SelectItem>
                <SelectItem value="walk_in">Walk-in</SelectItem>
                <SelectItem value="phone_call">Phone Call</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Leads Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredLeads.map((lead) => (
          <Card key={lead.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{lead.firstName} {lead.lastName}</CardTitle>
                  <p className="text-sm text-gray-500">{lead.email}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <Badge className={getStatusColor(lead.status)}>
                    {lead.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                  <Badge className={getPriorityColor(lead.priority)}>
                    {lead.priority.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{formatNepalPhone(lead.phone)}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Interested in: {lead.preferredCountries.join(', ')}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Follow-up: {formatNepalDate(lead.nextFollowUpDate)}</span>
                </div>

                {/* Conversion Probability */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Conversion Probability</span>
                    <span>{lead.conversionProbability}%</span>
                  </div>
                  <Progress value={lead.conversionProbability} className="h-1" />
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedLead(lead)}
                      className="flex-1"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    {lead.status === 'qualified' && (
                      <Button
                        size="sm"
                        onClick={() => convertToStudentMutation.mutate(lead.id)}
                        disabled={convertToStudentMutation.isPending}
                        className="flex-1"
                      >
                        Convert
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lead Detail Modal/Panel would go here */}
      {selectedLead && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Lead Details: {selectedLead.firstName} {selectedLead.lastName}</CardTitle>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => setIsEditMode(!isEditMode)}>
                  <Edit className="w-4 h-4 mr-1" />
                  {isEditMode ? 'View' : 'Edit'}
                </Button>
                <Button variant="outline" size="sm" onClick={() => setSelectedLead(null)}>
                  Close
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Contact Information</label>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex items-center"><Mail className="w-4 h-4 mr-2" />{selectedLead.email}</div>
                    <div className="flex items-center"><Phone className="w-4 h-4 mr-2" />{selectedLead.phone}</div>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Lead Source</label>
                  <p className="mt-1 text-sm capitalize">{selectedLead.source.replace('_', ' ')}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Assigned Consultant</label>
                  <p className="mt-1 text-sm">{selectedLead.assignedTo}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Academic Preferences</label>
                  <div className="mt-2 space-y-1 text-sm">
                    <p>Course Level: {selectedLead.courseLevel}</p>
                    <p>Preferred Countries: {selectedLead.preferredCountries.join(', ')}</p>
                    <p>Budget: Rs. {selectedLead.budget.toLocaleString()}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Timeline</label>
                  <div className="mt-2 space-y-1 text-sm">
                    <p>Created: {formatNepalDate(selectedLead.createdAt)}</p>
                    <p>Last Contact: {formatNepalDate(selectedLead.lastContactDate)}</p>
                    <p>Next Follow-up: {formatNepalDate(selectedLead.nextFollowUpDate)}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <label className="text-sm font-medium">Notes</label>
              {isEditMode ? (
                <Textarea
                  value={selectedLead.notes}
                  onChange={(e) => setSelectedLead({...selectedLead, notes: e.target.value})}
                  className="mt-2"
                  rows={3}
                />
              ) : (
                <p className="mt-2 text-sm text-gray-700">{selectedLead.notes}</p>
              )}
            </div>
            
            {isEditMode && (
              <div className="mt-6 flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsEditMode(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={() => {
                    updateLeadMutation.mutate({
                      leadId: selectedLead.id,
                      updates: { notes: selectedLead.notes }
                    });
                    setIsEditMode(false);
                  }}
                >
                  Save Changes
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}