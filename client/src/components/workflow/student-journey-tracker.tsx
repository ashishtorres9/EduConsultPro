import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatNepalDate, formatNPR } from '@/utils/format';
import {
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  FileText,
  Plane,
  CheckCircle,
  Clock,
  AlertCircle,
  MessageCircle,
  Calendar,
  DollarSign,
  Globe
} from 'lucide-react';

interface StudentJourneyStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'pending' | 'blocked';
  progress: number;
  estimatedCompletion?: string;
  assignedTo?: string;
  documents?: string[];
  notes?: string;
  lastUpdated?: string;
}

interface StudentJourneyTrackerProps {
  studentId: string;
  studentName: string;
  currentStatus: string;
  assignedConsultant: string;
  targetCountry: string;
  courseLevel: string;
  expectedDeparture: string;
  totalBudget: number;
  paidAmount: number;
  onUpdateStep: (stepId: string, notes: string) => void;
  onAdvanceStep: (stepId: string) => void;
}

export function StudentJourneyTracker({
  studentId,
  studentName,
  currentStatus,
  assignedConsultant,
  targetCountry,
  courseLevel,
  expectedDeparture,
  totalBudget,
  paidAmount,
  onUpdateStep,
  onAdvanceStep
}: StudentJourneyTrackerProps) {
  const [notes, setNotes] = useState('');
  const [activeStep, setActiveStep] = useState(currentStatus);

  // Nepal-specific student journey steps
  const journeySteps: StudentJourneyStep[] = [
    {
      id: 'inquiry',
      title: 'Initial Inquiry',
      description: 'Student expressed interest and provided basic information',
      status: 'completed',
      progress: 100,
      assignedTo: assignedConsultant,
      lastUpdated: '2025-01-15'
    },
    {
      id: 'counseling',
      title: 'Counseling Session',
      description: 'Career guidance and country/course selection',
      status: currentStatus === 'counseling' ? 'current' : 'completed',
      progress: currentStatus === 'counseling' ? 80 : 100,
      estimatedCompletion: '2-3 sessions',
      assignedTo: assignedConsultant,
      documents: ['Career Assessment Form', 'Preference Survey'],
      lastUpdated: '2025-01-20'
    },
    {
      id: 'choose_country_course',
      title: 'Country & Course Selection',
      description: 'Finalize destination country and specific program',
      status: currentStatus === 'choose_country_course' ? 'current' : 
             ['inquiry', 'counseling'].includes(currentStatus) ? 'pending' : 'completed',
      progress: currentStatus === 'choose_country_course' ? 60 : 
               ['inquiry', 'counseling'].includes(currentStatus) ? 0 : 100,
      estimatedCompletion: '1 week',
      assignedTo: assignedConsultant,
      documents: ['University Shortlist', 'Course Requirements'],
      notes: 'AI recommendation engine suggests 3 best-fit universities'
    },
    {
      id: 'document_collection',
      title: 'Document Collection',
      description: 'Gather and verify all required documents',
      status: currentStatus === 'document_collection' ? 'current' : 
             ['inquiry', 'counseling', 'choose_country_course'].includes(currentStatus) ? 'pending' : 'completed',
      progress: currentStatus === 'document_collection' ? 45 : 
               ['inquiry', 'counseling', 'choose_country_course'].includes(currentStatus) ? 0 : 100,
      estimatedCompletion: '2-3 weeks',
      assignedTo: assignedConsultant,
      documents: ['Transcripts', 'IELTS/TOEFL', 'SOP', 'LOR', 'Financial Proof', 'Passport'],
      notes: 'Student portal allows direct document upload with real-time verification'
    },
    {
      id: 'university_application',
      title: 'University Application',
      description: 'Submit applications to selected universities',
      status: currentStatus === 'university_application' ? 'current' : 
             ['inquiry', 'counseling', 'choose_country_course', 'document_collection'].includes(currentStatus) ? 'pending' : 'completed',
      progress: currentStatus === 'university_application' ? 30 : 
               ['inquiry', 'counseling', 'choose_country_course', 'document_collection'].includes(currentStatus) ? 0 : 100,
      estimatedCompletion: '1-2 weeks',
      assignedTo: assignedConsultant,
      documents: ['Application Forms', 'Fee Receipts', 'Submission Confirmations']
    },
    {
      id: 'admission_offer',
      title: 'Admission Offer',
      description: 'Receive and review university offers',
      status: currentStatus === 'admission_offer' ? 'current' : 
             ['visa_application', 'visa_approved', 'pre_departure_training', 'student_departs'].includes(currentStatus) ? 'completed' : 'pending',
      progress: currentStatus === 'admission_offer' ? 90 : 
               ['visa_application', 'visa_approved', 'pre_departure_training', 'student_departs'].includes(currentStatus) ? 100 : 0,
      estimatedCompletion: '4-8 weeks',
      assignedTo: assignedConsultant,
      documents: ['Offer Letters', 'Scholarship Details', 'Acceptance Letter']
    },
    {
      id: 'visa_application',
      title: 'Visa Application',
      description: 'Apply for student visa and prepare for interview',
      status: currentStatus === 'visa_application' ? 'current' : 
             ['visa_approved', 'pre_departure_training', 'student_departs'].includes(currentStatus) ? 'completed' : 'pending',
      progress: currentStatus === 'visa_application' ? 75 : 
               ['visa_approved', 'pre_departure_training', 'student_departs'].includes(currentStatus) ? 100 : 0,
      estimatedCompletion: '3-6 weeks',
      assignedTo: assignedConsultant,
      documents: ['Visa Application', 'Interview Preparation', 'Financial Documents'],
      notes: 'Embassy communication tracking and interview preparation included'
    },
    {
      id: 'visa_approved',
      title: 'Visa Approved',
      description: 'Visa granted - prepare for departure',
      status: currentStatus === 'visa_approved' ? 'current' : 
             ['pre_departure_training', 'student_departs'].includes(currentStatus) ? 'completed' : 'pending',
      progress: currentStatus === 'visa_approved' ? 95 : 
               ['pre_departure_training', 'student_departs'].includes(currentStatus) ? 100 : 0,
      estimatedCompletion: 'Immediate',
      assignedTo: assignedConsultant,
      documents: ['Visa Stamp', 'Travel Documents']
    },
    {
      id: 'pre_departure_training',
      title: 'Pre-Departure Training',
      description: 'Final preparations and orientation',
      status: currentStatus === 'pre_departure_training' ? 'current' : 
             currentStatus === 'student_departs' ? 'completed' : 'pending',
      progress: currentStatus === 'pre_departure_training' ? 85 : 
               currentStatus === 'student_departs' ? 100 : 0,
      estimatedCompletion: '1 week',
      assignedTo: assignedConsultant,
      documents: ['Accommodation Details', 'Airport Pickup', 'Emergency Contacts'],
      notes: 'Country-specific orientation and cultural preparation'
    },
    {
      id: 'student_departs',
      title: 'Student Departure',
      description: 'Successfully departed for studies',
      status: currentStatus === 'student_departs' ? 'completed' : 'pending',
      progress: currentStatus === 'student_departs' ? 100 : 0,
      estimatedCompletion: expectedDeparture,
      assignedTo: assignedConsultant,
      documents: ['Flight Confirmation', 'Arrival Confirmation']
    }
  ];

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'current':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'blocked':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'current':
        return 'bg-blue-100 text-blue-800';
      case 'blocked':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const currentProgress = journeySteps.find(step => step.status === 'current')?.progress || 0;
  const overallProgress = Math.round(
    (journeySteps.filter(step => step.status === 'completed').length / journeySteps.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Student Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {studentName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">{studentName}</CardTitle>
                <p className="text-gray-600">Student ID: #{studentId.slice(0, 8)}</p>
              </div>
            </div>
            <Badge className={getStatusColor('current')}>
              {currentStatus.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Consultant: {assignedConsultant}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Target: {targetCountry}</span>
            </div>
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Level: {courseLevel}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Departure: {formatNepalDate(expectedDeparture)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Budget: {formatNPR(totalBudget)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-600">Paid: {formatNPR(paidAmount)}</span>
            </div>
          </div>
          
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Overall Progress</span>
              <span className="text-gray-600">{overallProgress}% Complete</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Journey Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Student Journey Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {journeySteps.map((step, index) => (
              <div key={step.id} className="flex space-x-4">
                <div className="flex flex-col items-center">
                  {getStepIcon(step.status)}
                  {index < journeySteps.length - 1 && (
                    <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{step.title}</h4>
                    <Badge className={getStatusColor(step.status)}>
                      {step.status}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{step.description}</p>
                  
                  {step.status === 'current' && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progress</span>
                        <span>{step.progress}%</span>
                      </div>
                      <Progress value={step.progress} className="h-1" />
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {step.assignedTo && (
                      <div className="flex items-center space-x-2">
                        <User className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-600">Assigned: {step.assignedTo}</span>
                      </div>
                    )}
                    
                    {step.estimatedCompletion && (
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-600">ETA: {step.estimatedCompletion}</span>
                      </div>
                    )}
                    
                    {step.lastUpdated && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-600">Updated: {formatNepalDate(step.lastUpdated)}</span>
                      </div>
                    )}
                  </div>
                  
                  {step.documents && step.documents.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs text-gray-500 mb-2">Required Documents:</p>
                      <div className="flex flex-wrap gap-1">
                        {step.documents.map((doc, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {doc}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {step.notes && (
                    <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-800">
                      {step.notes}
                    </div>
                  )}
                  
                  {step.status === 'current' && (
                    <div className="mt-4 space-y-3">
                      <Textarea
                        placeholder="Add progress notes or updates..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="text-sm"
                      />
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          onClick={() => onUpdateStep(step.id, notes)}
                          disabled={!notes.trim()}
                        >
                          Update Notes
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onAdvanceStep(step.id)}
                        >
                          Mark Complete
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}