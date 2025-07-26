import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Send, 
  MessageSquare, 
  Mail, 
  Smartphone,
  Users,
  Filter,
  Eye,
  BarChart,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  status: string;
  country: string;
  selected: boolean;
}

interface Campaign {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'whatsapp';
  status: 'draft' | 'scheduled' | 'sent' | 'failed';
  recipients: number;
  sent: Date;
  openRate?: number;
  deliveryRate: number;
}

export function BulkMessaging() {
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Ram Sharma', email: 'ram@email.com', phone: '+977-9841234567', whatsapp: '+977-9841234567', status: 'document_collection', country: 'Japan', selected: false },
    { id: '2', name: 'Sita Gurung', email: 'sita@email.com', phone: '+977-9851234567', whatsapp: '+977-9851234567', status: 'visa_application', country: 'Canada', selected: false },
    { id: '3', name: 'Maya Poudel', email: 'maya@email.com', phone: '+977-9861234567', whatsapp: '+977-9861234567', status: 'admission_offer', country: 'Australia', selected: false },
    { id: '4', name: 'Bikash KC', email: 'bikash@email.com', phone: '+977-9871234567', whatsapp: '+977-9871234567', status: 'counseling', country: 'Korea', selected: false },
    { id: '5', name: 'Priya Thapa', email: 'priya@email.com', phone: '+977-9881234567', whatsapp: '+977-9881234567', status: 'university_application', country: 'Japan', selected: false }
  ]);

  const [campaigns] = useState<Campaign[]>([
    { id: '1', name: 'Document Deadline Reminder', type: 'email', status: 'sent', recipients: 25, sent: new Date(Date.now() - 2 * 60 * 60 * 1000), openRate: 78, deliveryRate: 96 },
    { id: '2', name: 'Visa Interview Preparation', type: 'sms', status: 'sent', recipients: 12, sent: new Date(Date.now() - 24 * 60 * 60 * 1000), deliveryRate: 100 },
    { id: '3', name: 'New Intake Announcement', type: 'whatsapp', status: 'scheduled', recipients: 45, sent: new Date(Date.now() + 2 * 60 * 60 * 1000), deliveryRate: 0 },
    { id: '4', name: 'Application Status Update', type: 'email', status: 'draft', recipients: 0, sent: new Date(), deliveryRate: 0 }
  ]);

  const [messageType, setMessageType] = useState<'email' | 'sms' | 'whatsapp'>('email');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [smsBalance] = useState({
    mnotify: 1250,
    sparrow: 890
  });

  const messageTemplates = {
    email: [
      { name: 'Document Reminder', content: 'Dear {name}, please submit your {document} by {deadline}. Contact us if you need assistance.' },
      { name: 'Visa Approval', content: 'Congratulations {name}! Your {country} visa has been approved. Please schedule your pre-departure session.' },
      { name: 'Application Update', content: 'Hi {name}, your application status has been updated to: {status}. Check your portal for details.' }
    ],
    sms: [
      { name: 'Quick Reminder', content: 'Hi {name}, urgent: {document} due in {days} days. Submit ASAP. -EduConsult' },
      { name: 'Visa Success', content: 'Congratulations! {name}, your {country} visa approved! Call us: 01-4123456 -EduConsult' },
      { name: 'Meeting Reminder', content: '{name}, reminder: Meeting tomorrow at {time}. Location: EduConsult Office -Team' }
    ],
    whatsapp: [
      { name: 'Document Alert', content: '🔔 {name}, your {document} deadline is approaching ({days} days left). Please upload to your portal.' },
      { name: 'Celebration', content: '🎉 Amazing news {name}! Your {country} visa is approved! Time to celebrate and prepare for your journey.' },
      { name: 'Status Update', content: '📋 Hi {name}, your application status: {status}. Next step: {next_step}. Any questions? Reply here!' }
    ]
  };

  const toggleStudentSelection = (studentId: string) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId ? { ...student, selected: !student.selected } : student
    ));
  };

  const selectAllStudents = () => {
    const filteredStudents = getFilteredStudents();
    const allSelected = filteredStudents.every(s => s.selected);
    setStudents(prev => prev.map(student => ({
      ...student,
      selected: filteredStudents.includes(student) ? !allSelected : student.selected
    })));
  };

  const getFilteredStudents = () => {
    return students.filter(student => {
      const countryMatch = filterCountry === 'all' || student.country === filterCountry;
      const statusMatch = filterStatus === 'all' || student.status === filterStatus;
      return countryMatch && statusMatch;
    });
  };

  const selectedStudents = students.filter(s => s.selected);

  const getMessageChannelIcon = (type: 'email' | 'sms' | 'whatsapp') => {
    switch (type) {
      case 'email': return <Mail className="h-4 w-4" />;
      case 'sms': return <Smartphone className="h-4 w-4" />;
      case 'whatsapp': return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'scheduled': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'failed': return <AlertCircle className="h-4 w-4 text-red-600" />;
      default: return <Eye className="h-4 w-4 text-gray-600" />;
    }
  };

  const sendBulkMessage = async () => {
    if (selectedStudents.length === 0 || !message.trim()) return;

    console.log(`Sending ${messageType} to ${selectedStudents.length} students:`, message);
    
    // In production, this would call the communication service API
    // await fetch('/api/communication/bulk-send', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     type: messageType,
    //     recipients: selectedStudents,
    //     subject,
    //     message
    //   })
    // });

    alert(`Message sent to ${selectedStudents.length} students via ${messageType}!`);
    setMessage('');
    setSubject('');
    setStudents(prev => prev.map(s => ({ ...s, selected: false })));
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bulk Communication Center</h1>
          <p className="text-gray-600 mt-1">Send messages to students via Email, SMS (MNotify/Sparrow), and WhatsApp</p>
        </div>
        <div className="flex items-center space-x-4">
          <Card className="p-3">
            <div className="text-center">
              <p className="text-sm text-gray-600">MNotify Balance</p>
              <p className="font-bold text-green-600">{smsBalance.mnotify} SMS</p>
            </div>
          </Card>
          <Card className="p-3">
            <div className="text-center">
              <p className="text-sm text-gray-600">Sparrow SMS Balance</p>
              <p className="font-bold text-blue-600">{smsBalance.sparrow} SMS</p>
            </div>
          </Card>
        </div>
      </div>

      <Tabs defaultValue="compose" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="compose">Compose Message</TabsTrigger>
          <TabsTrigger value="campaigns">Campaign History</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Compose Message Tab */}
        <TabsContent value="compose" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Message Composition */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send className="h-5 w-5" />
                    <span>Compose Message</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex space-x-4">
                    <Select value={messageType} onValueChange={(value: 'email' | 'sms' | 'whatsapp') => setMessageType(value)}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">📧 Email</SelectItem>
                        <SelectItem value="sms">📱 SMS</SelectItem>
                        <SelectItem value="whatsapp">💬 WhatsApp</SelectItem>
                      </SelectContent>
                    </Select>
                    <Badge variant="outline" className="py-2">
                      {selectedStudents.length} recipients selected
                    </Badge>
                  </div>

                  {messageType === 'email' && (
                    <Input
                      placeholder="Subject line..."
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  )}

                  <Textarea
                    placeholder={`Type your ${messageType} message here... Use {name}, {country}, {status} for personalization.`}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={messageType === 'sms' ? 4 : 8}
                    className="resize-none"
                  />

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      {messageType === 'sms' && (
                        <span className={message.length > 160 ? 'text-red-600' : ''}>
                          {message.length}/160 characters
                        </span>
                      )}
                    </div>
                    <Button 
                      onClick={sendBulkMessage}
                      disabled={selectedStudents.length === 0 || !message.trim()}
                      className="flex items-center space-x-2"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send to {selectedStudents.length} students</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Message Templates */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Templates</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {messageTemplates[messageType].map((template, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-start text-left h-auto p-3"
                        onClick={() => {
                          setMessage(template.content);
                          if (messageType === 'email') {
                            setSubject(template.name);
                          }
                        }}
                      >
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <div className="text-sm text-gray-600 truncate">{template.content}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Student Selection */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span>Select Recipients</span>
                    </div>
                    <Button size="sm" onClick={selectAllStudents}>
                      {getFilteredStudents().every(s => s.selected) ? 'Deselect All' : 'Select All'}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Filters */}
                  <div className="space-y-2">
                    <Select value={filterCountry} onValueChange={setFilterCountry}>
                      <SelectTrigger>
                        <SelectValue placeholder="Filter by Country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Countries</SelectItem>
                        <SelectItem value="Japan">Japan</SelectItem>
                        <SelectItem value="Korea">Korea</SelectItem>
                        <SelectItem value="Canada">Canada</SelectItem>
                        <SelectItem value="Australia">Australia</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger>
                        <SelectValue placeholder="Filter by Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="inquiry">Inquiry</SelectItem>
                        <SelectItem value="counseling">Counseling</SelectItem>
                        <SelectItem value="document_collection">Document Collection</SelectItem>
                        <SelectItem value="university_application">University Application</SelectItem>
                        <SelectItem value="admission_offer">Admission Offer</SelectItem>
                        <SelectItem value="visa_application">Visa Application</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Student List */}
                  <ScrollArea className="h-96">
                    <div className="space-y-2">
                      {getFilteredStudents().map((student) => (
                        <div key={student.id} className="flex items-center space-x-2 p-2 border rounded hover:bg-gray-50">
                          <Checkbox
                            checked={student.selected}
                            onCheckedChange={() => toggleStudentSelection(student.id)}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{student.name}</p>
                            <div className="flex items-center space-x-2 text-xs text-gray-600">
                              <Badge variant="outline" className="text-xs">{student.country}</Badge>
                              <span className="truncate">{student.status.replace('_', ' ')}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Campaign History Tab */}
        <TabsContent value="campaigns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(campaign.status)}
                      <div>
                        <h3 className="font-medium">{campaign.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          {getMessageChannelIcon(campaign.type)}
                          <span>{campaign.type.toUpperCase()}</span>
                          <span>•</span>
                          <span>{campaign.recipients} recipients</span>
                          <span>•</span>
                          <span>{campaign.sent.toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      {campaign.status === 'sent' && (
                        <div className="text-right text-sm">
                          <div className="text-green-600 font-medium">{campaign.deliveryRate}% delivered</div>
                          {campaign.openRate && (
                            <div className="text-blue-600">{campaign.openRate}% opened</div>
                          )}
                        </div>
                      )}
                      <Badge className={
                        campaign.status === 'sent' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        campaign.status === 'failed' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <span>Email Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Sent This Month</span>
                    <span className="font-semibold">245</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Delivery Rate</span>
                    <span className="font-semibold text-green-600">96.3%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Open Rate</span>
                    <span className="font-semibold text-blue-600">74.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Click Rate</span>
                    <span className="font-semibold text-purple-600">32.1%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Smartphone className="h-5 w-5 text-green-600" />
                  <span>SMS Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Sent This Month</span>
                    <span className="font-semibold">189</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Delivery Rate</span>
                    <span className="font-semibold text-green-600">99.1%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Response Rate</span>
                    <span className="font-semibold text-blue-600">18.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Cost per SMS</span>
                    <span className="font-semibold">NPR 2.5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-green-500" />
                  <span>WhatsApp Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Sent This Month</span>
                    <span className="font-semibold">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Delivery Rate</span>
                    <span className="font-semibold text-green-600">98.7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Read Rate</span>
                    <span className="font-semibold text-blue-600">89.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Reply Rate</span>
                    <span className="font-semibold text-purple-600">45.3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}