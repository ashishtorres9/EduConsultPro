import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Download,
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  MapPin,
  GraduationCap,
  MessageCircle
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  status: 'pending' | 'submitted' | 'verified' | 'rejected';
  uploadedDate?: Date;
  deadline: Date;
  required: boolean;
}

interface StatusUpdate {
  id: string;
  status: string;
  date: Date;
  description: string;
  counselor: string;
}

export function StudentPortal() {
  const [, setLocation] = useLocation();
  // Simulate student data - In production, this would come from API
  const [studentData] = useState({
    id: 'STU001',
    name: 'Ram Sharma',
    email: 'ram.sharma@email.com',
    phone: '+977-9841234567',
    whatsapp: '+977-9841234567',
    currentStatus: 'document_collection',
    targetCountries: ['Japan', 'Korea'],
    targetProgram: 'Computer Science',
    counselor: 'Priya Sharma',
    applicationProgress: 45
  });

  const [documents] = useState<Document[]>([
    {
      id: 'doc1',
      name: 'Academic Transcripts',
      status: 'verified',
      uploadedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      required: true
    },
    {
      id: 'doc2',
      name: 'IELTS Certificate',
      status: 'submitted',
      uploadedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      required: true
    },
    {
      id: 'doc3',
      name: 'Statement of Purpose',
      status: 'pending',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      required: true
    },
    {
      id: 'doc4',
      name: 'Financial Documents',
      status: 'pending',
      deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      required: true
    },
    {
      id: 'doc5',
      name: 'Passport Copy',
      status: 'verified',
      uploadedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      required: true
    }
  ]);

  const [statusHistory] = useState<StatusUpdate[]>([
    {
      id: '1',
      status: 'Inquiry Received',
      date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      description: 'Initial inquiry for Japan and Korea programs received',
      counselor: 'Priya Sharma'
    },
    {
      id: '2',
      status: 'Counseling Scheduled',
      date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000),
      description: 'First counseling session scheduled for program selection',
      counselor: 'Priya Sharma'
    },
    {
      id: '3',
      status: 'Document Collection Started',
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      description: 'Document checklist provided, collection process initiated',
      counselor: 'Priya Sharma'
    }
  ]);

  const [messages] = useState([
    {
      id: '1',
      from: 'Priya Sharma',
      message: 'Hello Ram! Your IELTS certificate has been verified. Please submit your Statement of Purpose by next week.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: 'incoming'
    },
    {
      id: '2',
      from: 'You',
      message: 'Thank you Priya ma\'am. I\'ll submit my SOP by this Friday. Can you please review my draft?',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      type: 'outgoing'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800 border-green-200';
      case 'submitted': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-4 w-4" />;
      case 'submitted': return <Clock className="h-4 w-4" />;
      case 'pending': return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getDaysLeft = (deadline: Date) => {
    const days = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Student Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{studentData.name}</h1>
                <p className="text-gray-600">Student ID: {studentData.id}</p>
                <p className="text-sm text-gray-500">
                  Target: {studentData.targetProgram} in {studentData.targetCountries.join(', ')}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm text-gray-600">Application Progress</span>
                <Badge variant="outline">{studentData.applicationProgress}%</Badge>
              </div>
              <Progress value={studentData.applicationProgress} className="w-48" />
            </div>
          </div>
        </CardContent>
      </Card>

      {(studentData.currentStatus === 'inquiry' || studentData.currentStatus === 'counseling') && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">Ready to Start Counseling?</h3>
                <p className="text-sm text-blue-700">Complete your counseling session to proceed with course selection.</p>
              </div>
              <Button
                onClick={() => setLocation(`/counseling?studentId=${studentData.id}`)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Start Counseling
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="documents" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="status">Status Tracking</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="contact">Contact & Support</TabsTrigger>
        </TabsList>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Document Checklist</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(doc.status)}
                      <div>
                        <h3 className="font-medium">{doc.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>Due: {doc.deadline.toLocaleDateString()}</span>
                          <span>•</span>
                          <span className={getDaysLeft(doc.deadline) <= 3 ? 'text-red-600 font-medium' : ''}>
                            {getDaysLeft(doc.deadline)} days left
                          </span>
                          {doc.required && <Badge variant="outline" className="text-xs">Required</Badge>}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(doc.status)}>
                        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                      </Badge>
                      {doc.status === 'pending' ? (
                        <Button size="sm">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Status Tracking Tab */}
        <TabsContent value="status" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <div>
                      <h3 className="font-medium">Document Collection</h3>
                      <p className="text-sm text-gray-600">Currently collecting required documents</p>
                    </div>
                  </div>
                  <div className="pl-6 space-y-2">
                    <p className="text-sm text-gray-600">Counselor: {studentData.counselor}</p>
                    <p className="text-sm text-gray-600">Last Updated: 2 hours ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Submit Statement of Purpose</p>
                      <p className="text-xs text-gray-600">Due in 7 days</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <FileText className="h-4 w-4 text-orange-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Prepare Financial Documents</p>
                      <p className="text-xs text-gray-600">Due in 20 days</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MessageSquare className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Schedule University Selection Meeting</p>
                      <p className="text-xs text-gray-600">After document submission</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Status History</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-4">
                  {statusHistory.map((update, index) => (
                    <div key={update.id} className="flex space-x-3">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                        {index < statusHistory.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-2"></div>}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-sm">{update.status}</h3>
                          <span className="text-xs text-gray-500">{update.date.toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{update.description}</p>
                        <p className="text-xs text-gray-500 mt-1">By: {update.counselor}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Messages Tab */}
        <TabsContent value="messages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Messages with Counselor</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96 border rounded-lg p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'outgoing' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.type === 'outgoing' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium">{message.from}</span>
                          <span className="text-xs opacity-70">
                            {message.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm">{message.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="flex space-x-2 mt-4">
                <Input placeholder="Type your message..." className="flex-1" />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact & Support Tab */}
        <TabsContent value="contact" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Counselor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">PS</span>
                    </div>
                    <div>
                      <h3 className="font-medium">{studentData.counselor}</h3>
                      <p className="text-sm text-gray-600">Senior Education Counselor</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Counselor
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      WhatsApp Chat
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Office Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 text-gray-600 mt-1" />
                    <div>
                      <p className="text-sm font-medium">EduConsult Pro</p>
                      <p className="text-sm text-gray-600">
                        Kamalpokhari, Kathmandu<br />
                        Nepal
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-gray-600" />
                    <p className="text-sm">+977-1-4123456</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-gray-600" />
                    <p className="text-sm">info@educonsult.np</p>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-sm font-medium mb-2">Office Hours</h4>
                    <p className="text-sm text-gray-600">
                      Sunday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <details className="border rounded-lg p-3">
                  <summary className="font-medium cursor-pointer">How long does the visa process take?</summary>
                  <p className="text-sm text-gray-600 mt-2">
                    Visa processing times vary by country: Japan (3-4 months), Korea (2-3 months), 
                    Canada (4-12 weeks), Australia (4-6 weeks).
                  </p>
                </details>
                <details className="border rounded-lg p-3">
                  <summary className="font-medium cursor-pointer">Can I track my application status online?</summary>
                  <p className="text-sm text-gray-600 mt-2">
                    Yes! This portal allows you to track your application status in real-time, 
                    view document requirements, and communicate with your counselor.
                  </p>
                </details>
                <details className="border rounded-lg p-3">
                  <summary className="font-medium cursor-pointer">What if my documents are rejected?</summary>
                  <p className="text-sm text-gray-600 mt-2">
                    If documents are rejected, you'll receive detailed feedback on what needs to be corrected. 
                    Your counselor will guide you through the resubmission process.
                  </p>
                </details>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}