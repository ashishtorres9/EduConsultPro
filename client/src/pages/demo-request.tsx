import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  CheckCircle, 
  Star, 
  ArrowRight,
  Globe,
  GraduationCap,
  Calendar,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function DemoRequestPage() {
  const [formData, setFormData] = useState({
    organizationType: 'consultancy',
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    location: '',
    currentStudents: '',
    destinationCountries: [] as string[],
    features: [] as string[],
    studentPortal: false,
    requirements: '',
    preferredDemo: 'online'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const destinations = [
    'Japan', 'Korea', 'Canada', 'Australia', 'USA', 'UK', 'Germany', 'New Zealand'
  ];

  const consultancyFeatures = [
    'Student Lifecycle Management',
    'AI-Powered University Matching',
    'Document Management System',
    'Visa & Application Tracking',
    'Commission Management',
    'Analytics & Reporting',
    'Communication Hub',
    'Automated Workflows'
  ];

  const handleCountryToggle = (country: string) => {
    setFormData(prev => ({
      ...prev,
      destinationCountries: prev.destinationCountries.includes(country)
        ? prev.destinationCountries.filter(c => c !== country)
        : [...prev.destinationCountries, country]
    }));
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Submit demo request
      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast({
          title: "Demo Request Submitted!",
          description: "Please login or register to access the consultancy platform.",
        });
        
        // Redirect to auth page with demo parameter after successful submission
        setTimeout(() => {
          window.location.href = '/auth?from=demo';
        }, 2000);
        
        // Reset form
        setFormData({
          organizationType: 'consultancy',
          organizationName: '',
          contactPerson: '',
          email: '',
          phone: '',
          location: '',
          currentStudents: '',
          destinationCountries: [],
          features: [],
          studentPortal: false,
          requirements: '',
          preferredDemo: 'online'
        });
      } else {
        throw new Error('Failed to submit request');
      }
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive"
      });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 rounded-lg p-2">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">EduConsult Pro</h1>
                <p className="text-gray-600">Complete Education Consultancy Platform</p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-800 px-3 py-1">
              Free Demo Available
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Request Your Personalized Demo
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                See how EduConsult Pro can transform your education consultancy operations with AI-powered automation and comprehensive student management.
              </p>
            </div>

            {/* Key Benefits */}
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span>Why Choose EduConsult Pro?</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Complete Student Lifecycle</h4>
                    <p className="text-sm text-gray-600">From inquiry to departure - manage everything in one platform</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">AI-Powered Matching</h4>
                    <p className="text-sm text-gray-600">Smart university recommendations based on student profiles</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Revenue Optimization</h4>
                    <p className="text-sm text-gray-600">Track commissions, manage partnerships, boost profitability</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Student Portal Integration</h4>
                    <p className="text-sm text-gray-600">Optional student portal for enhanced service delivery</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">New Baneshwor, Kathmandu, Nepal</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">+977-1-4782945, +977-9851234567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">info@educonsultpro.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Mon-Fri: 9AM-6PM, Sat: 9AM-4PM</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Demo Request Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Request Platform Demo</CardTitle>
              <p className="text-gray-600">Fill out the form below and we'll schedule a personalized demo for your consultancy.</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Organization Type */}
                <div>
                  <Label className="text-base font-medium">I am a...</Label>
                  <RadioGroup 
                    value={formData.organizationType} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, organizationType: value }))}
                    className="mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="consultancy" id="consultancy" />
                      <Label htmlFor="consultancy" className="flex items-center space-x-2">
                        <Building2 className="w-4 h-4" />
                        <span>Education Consultancy</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="agent" id="agent" />
                      <Label htmlFor="agent" className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>Consultant/Agent</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="organizationName">
                      {formData.organizationType === 'consultancy' ? 'Consultancy Name' : 'Organization/Firm'}
                    </Label>
                    <Input
                      id="organizationName"
                      value={formData.organizationName}
                      onChange={(e) => setFormData(prev => ({ ...prev, organizationName: e.target.value }))}
                      placeholder="Enter organization name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactPerson">Contact Person</Label>
                    <Input
                      id="contactPerson"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData(prev => ({ ...prev, contactPerson: e.target.value }))}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+977-9XXXXXXXXX"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="City, Nepal"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="currentStudents">Current Students/Month</Label>
                    <Input
                      id="currentStudents"
                      value={formData.currentStudents}
                      onChange={(e) => setFormData(prev => ({ ...prev, currentStudents: e.target.value }))}
                      placeholder="e.g., 50-100"
                    />
                  </div>
                </div>

                {/* Destination Countries */}
                <div>
                  <Label className="text-base font-medium">Target Destination Countries</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                    {destinations.map((country) => (
                      <div key={country} className="flex items-center space-x-2">
                        <Checkbox
                          id={country}
                          checked={formData.destinationCountries.includes(country)}
                          onCheckedChange={() => handleCountryToggle(country)}
                        />
                        <Label htmlFor={country} className="text-sm">{country}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Platform Features Interest */}
                <div>
                  <Label className="text-base font-medium">Features of Interest</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    {consultancyFeatures.map((feature) => (
                      <div key={feature} className="flex items-center space-x-2">
                        <Checkbox
                          id={feature}
                          checked={formData.features.includes(feature)}
                          onCheckedChange={() => handleFeatureToggle(feature)}
                        />
                        <Label htmlFor={feature} className="text-sm">{feature}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Student Portal Option */}
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="studentPortal"
                      checked={formData.studentPortal}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, studentPortal: !!checked }))}
                    />
                    <Label htmlFor="studentPortal" className="font-medium">
                      Include Student Portal Feature
                    </Label>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Add a dedicated student portal where your students can track their application progress, 
                    access resources, and communicate directly with consultants.
                  </p>
                </div>

                {/* Demo Preference */}
                <div>
                  <Label className="text-base font-medium">Preferred Demo Type</Label>
                  <RadioGroup 
                    value={formData.preferredDemo} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, preferredDemo: value }))}
                    className="mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="online" id="online" />
                      <Label htmlFor="online">Online Demo (Zoom/Teams)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="onsite" id="onsite" />
                      <Label htmlFor="onsite">On-site Demo (Kathmandu only)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="trial" id="trial" />
                      <Label htmlFor="trial">Free Trial Access (30 days)</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Requirements */}
                <div>
                  <Label htmlFor="requirements">Specific Requirements</Label>
                  <Textarea
                    id="requirements"
                    value={formData.requirements}
                    onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                    placeholder="Tell us about your current challenges, specific needs, or questions about the platform..."
                    rows={4}
                  />
                </div>

                <div className="space-y-3">
                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Request Demo'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Already have an account?</p>
                    <Button 
                      variant="outline" 
                      className="w-full" 
                      size="lg"
                      onClick={() => window.location.href = '/auth?from=demo'}
                    >
                      Access Platform Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}