import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { formatForeignCurrency } from '@/utils/format';
import { EXCHANGE_RATES } from '@/utils/constants';
import { 
  GraduationCap, 
  Globe, 
  Users, 
  FileText, 
  CheckCircle, 
  TrendingUp,
  Award,
  Plane,
  MapPin,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  BookOpen,
  MessageCircle,
  Star,
  ArrowRight,
  Play,
  Clock,
  Briefcase,
  Shield
} from 'lucide-react';
import { Link } from 'wouter';

export default function LandingPage() {
  const [email, setEmail] = useState('');

  const destinations = [
    { 
      country: 'Japan', 
      flag: '🇯🇵', 
      programs: 'Engineering, Technology, Language Studies',
      scholarships: 'Up to ¥2,000,000',
      visaRate: '95%'
    },
    { 
      country: 'Canada', 
      flag: '🇨🇦', 
      programs: 'Business, Healthcare, IT',
      scholarships: `Up to ${formatForeignCurrency(25000, 'CAD', EXCHANGE_RATES.CAD).npr}`,
      visaRate: '92%'
    },
    { 
      country: 'Australia', 
      flag: '🇦🇺', 
      programs: 'Medicine, Engineering, Arts',
      scholarships: `Up to ${formatForeignCurrency(30000, 'AUD', EXCHANGE_RATES.AUD).npr}`,
      visaRate: '90%'
    },
    { 
      country: 'South Korea', 
      flag: '🇰🇷', 
      programs: 'Technology, Arts, Business',
      scholarships: 'Up to ₩15,000,000',
      visaRate: '88%'
    }
  ];

  const successStories = [
    {
      name: 'Rajesh Sharma',
      university: 'University of Tokyo',
      course: 'Computer Science',
      year: '2024',
      scholarship: formatForeignCurrency(1500000, 'JPY', EXCHANGE_RATES.JPY).npr,
      image: '👨‍🎓'
    },
    {
      name: 'Priya Adhikari',
      university: 'University of Toronto',
      course: 'Business Administration',
      year: '2024',
      scholarship: formatForeignCurrency(20000, 'CAD', EXCHANGE_RATES.CAD).npr,
      image: '👩‍🎓'
    },
    {
      name: 'Amit Gurung',
      university: 'University of Melbourne',
      course: 'Engineering',
      year: '2023',
      scholarship: formatForeignCurrency(25000, 'AUD', EXCHANGE_RATES.AUD).npr,
      image: '👨‍🎓'
    }
  ];

  const services = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: 'Unified Student Management',
      description: 'Complete lifecycle management from inquiry to departure with synchronized consultancy and student portals.'
    },
    {
      icon: <FileText className="w-8 h-8 text-green-600" />,
      title: 'Document Hub',
      description: 'Centralized document management where students upload and consultants verify with real-time status updates.'
    },
    {
      icon: <Plane className="w-8 h-8 text-purple-600" />,
      title: 'Visa Tracking System',
      description: 'End-to-end visa application tracking visible to both consultants and students with automated notifications.'
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-orange-600" />,
      title: 'Application Pipeline',
      description: 'Streamlined university applications with consultancy oversight and student self-service capabilities.'
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-emerald-600" />,
      title: 'Communication Hub',
      description: 'Integrated messaging between consultants and students with automated follow-ups and reminders.'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-red-600" />,
      title: 'Progress Analytics',
      description: 'Real-time dashboards for consultants and progress tracking for students throughout their journey.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 rounded-lg p-2">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">EduConsult Pro</h1>
                <p className="text-sm text-gray-600">Nepal's Premier Education Consultancy</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/auth">Platform Login</Link>
              </Button>
              <Button asChild>
                <Link href="/demo">Request Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-blue-100 text-blue-800 mb-6">
                🎓 Integrated Consultancy & Student Management Platform
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Complete Education
                <span className="text-blue-600"> Consultancy Platform</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Unified platform for consultancies and students. Streamline your entire education journey from inquiry to departure with our comprehensive management system and student portal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="text-lg px-8 py-4" asChild>
                  <Link href="/demo">
                    Request Demo
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-4" asChild>
                  <Link href="/auth">
                    <Play className="w-5 h-5 mr-2" />
                    Platform Login</Link>
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  95% Visa Success Rate
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  2000+ Happy Students
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  Expert Counselors
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Quick Consultation</h3>
                <div className="space-y-4">
                  <Input 
                    placeholder="Your Full Name" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  <Input 
                    placeholder="Email Address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  <Input 
                    placeholder="Phone Number" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  <select className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white">
                    <option value="">Preferred Destination</option>
                    <option value="japan">Japan</option>
                    <option value="canada">Canada</option>
                    <option value="australia">Australia</option>
                    <option value="korea">South Korea</option>
                  </select>
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                    Get Free Consultation
                  </Button>
                </div>
                <p className="text-sm text-white/80 mt-4">
                  Get expert advice within 24 hours. No obligations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">2000+</div>
              <div className="text-gray-600">Students Placed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Visa Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Partner Universities</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Study Destinations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Top Study Destinations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore world-class education opportunities in our partner countries with excellent career prospects and living standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((dest, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="text-4xl mb-2">{dest.flag}</div>
                  <CardTitle className="text-xl">{dest.country}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Popular Programs:</p>
                      <p className="text-sm text-gray-600">{dest.programs}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Scholarships:</p>
                      <p className="text-sm text-green-600 font-medium">{dest.scholarships}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Visa Success Rate:</span>
                      <Badge className="bg-green-100 text-green-800">{dest.visaRate}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solution serving both consultancies and students with synchronized workflows and role-based access control.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Synchronized Workflow Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Synchronized Student Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how the same student application process appears differently for consultancies and students, ensuring transparency and collaboration.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Consultancy View */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-200">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-600 rounded-lg p-2">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Consultancy Dashboard View</h3>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4 py-3 bg-blue-50 rounded-r-lg">
                  <h4 className="font-semibold text-gray-900">Student: Rajesh Sharma</h4>
                  <p className="text-sm text-gray-600">Status: Visa Application Stage</p>
                  <div className="flex items-center mt-2 space-x-4">
                    <Badge className="bg-yellow-100 text-yellow-800">Action Required</Badge>
                    <span className="text-sm text-gray-500">Due: 2 days</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Document Review</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Application Submitted</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <span className="text-sm">Visa Interview Prep</span>
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
                
                <div className="bg-gray-100 p-3 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-2">Quick Actions:</h5>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">Schedule Call</Button>
                    <Button size="sm" variant="outline">Send Documents</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Student View */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-200">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-600 rounded-lg p-2">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Student Portal View</h3>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-4 border-purple-600 pl-4 py-3 bg-purple-50 rounded-r-lg">
                  <h4 className="font-semibold text-gray-900">Welcome back, Rajesh!</h4>
                  <p className="text-sm text-gray-600">Japan Application Progress: 75% Complete</p>
                  <div className="mt-2">
                    <Progress value={75} className="h-2" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm">Documents Verified ✓</span>
                    <span className="text-xs text-green-600">Approved</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm">University Application ✓</span>
                    <span className="text-xs text-green-600">Submitted</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm">Visa Interview Preparation</span>
                    <span className="text-xs text-blue-600">In Progress</span>
                  </div>
                </div>
                
                <div className="bg-gray-100 p-3 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-2">Next Steps:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Practice interview questions</li>
                    <li>• Complete medical checkup</li>
                    <li>• Prepare financial documents</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <div className="bg-green-100 rounded-xl p-6 inline-block">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div>
                  <h4 className="font-semibold text-green-900">Perfect Synchronization</h4>
                  <p className="text-green-700">Same data, different views - ensuring transparency and efficiency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Benefits & Career Preparation */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-800 mb-4">
              🚀 Student Benefits & Career Preparation
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Career Preparation Program</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Beyond consultancy services, we provide comprehensive career preparation benefits that set our students up for success in their international education journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 rounded-lg p-3 w-fit mb-4">
                <GraduationCap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pre-Departure Training</h3>
              <p className="text-gray-600 mb-4">Comprehensive orientation covering cultural adaptation, academic expectations, and life skills for international students.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Cultural orientation sessions</li>
                <li>• Academic writing workshops</li>
                <li>• Banking & accommodation guidance</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 rounded-lg p-3 w-fit mb-4">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Language Proficiency Support</h3>
              <p className="text-gray-600 mb-4">IELTS/TOEFL preparation classes and ongoing language support to ensure academic success.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Free IELTS preparation courses</li>
                <li>• Speaking practice sessions</li>
                <li>• Academic English workshops</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 rounded-lg p-3 w-fit mb-4">
                <Briefcase className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Career Development</h3>
              <p className="text-gray-600 mb-4">Professional development programs including resume building, interview skills, and internship guidance.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• CV/Resume writing workshops</li>
                <li>• Mock interview sessions</li>
                <li>• LinkedIn profile optimization</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 rounded-lg p-3 w-fit mb-4">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Alumni Network</h3>
              <p className="text-gray-600 mb-4">Connect with successful graduates in your destination country for mentorship and networking opportunities.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Alumni mentorship program</li>
                <li>• Country-specific networking</li>
                <li>• Career guidance sessions</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-red-100 rounded-lg p-3 w-fit mb-4">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Ongoing Support</h3>
              <p className="text-gray-600 mb-4">24/7 support system throughout your academic journey with emergency assistance and academic guidance.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 24/7 emergency helpline</li>
                <li>• Academic progress monitoring</li>
                <li>• Mental health support</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-indigo-100 rounded-lg p-3 w-fit mb-4">
                <Award className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Scholarship Assistance</h3>
              <p className="text-gray-600 mb-4">Dedicated scholarship research and application support to reduce financial burden of international education.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Scholarship database access</li>
                <li>• Application essay assistance</li>
                <li>• Financial planning guidance</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Choose Our Career Preparation Program?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">95%</div>
                  <p className="text-sm opacity-90">Students successfully placed in top universities</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">2000+</div>
                  <p className="text-sm opacity-90">Students prepared for international careers</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <p className="text-sm opacity-90">Ongoing support throughout your journey</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from Nepali students who achieved their dreams with our guidance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-4">{story.image}</div>
                    <h3 className="text-xl font-semibold text-gray-900">{story.name}</h3>
                    <p className="text-blue-600 font-medium">{story.course}</p>
                    <p className="text-gray-600">{story.university}</p>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Scholarship Received:</span>
                      <Badge className="bg-green-100 text-green-800">{story.scholarship}</Badge>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-gray-600">Year:</span>
                      <span className="text-sm font-medium">{story.year}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Platform Access */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">Choose Your Platform Access</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              One platform, two experiences. Access as a consultancy for management or as a student for tracking your journey.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-blue-800 rounded-2xl p-8">
              <div className="text-center mb-6">
                <Users className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Consultancy Portal</h3>
                <p className="text-blue-200">Complete management system for education consultancies</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Student lifecycle management</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>University partnership tracking</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Commission and revenue analytics</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Team collaboration tools</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Automated workflows</span>
                </li>
              </ul>
              <Button className="w-full bg-white text-blue-800 hover:bg-gray-100" asChild>
                <Link href="/auth">Access Consultancy Portal</Link>
              </Button>
            </div>
            
            <div className="bg-purple-800 rounded-2xl p-8">
              <div className="text-center mb-6">
                <GraduationCap className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Student Portal</h3>
                <p className="text-purple-200">Track your education journey from inquiry to departure</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Application status tracking</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Document upload and management</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Visa progress monitoring</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Direct consultant communication</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Pre-departure resources</span>
                </li>
              </ul>
              <Button className="w-full bg-white text-purple-800 hover:bg-gray-100" asChild>
                <Link href="/auth">Access Student Portal</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Contact EduConsult Pro</h2>
            <p className="text-xl text-gray-300 mb-12">
              Ready to transform your education consultancy operations? Get in touch with our team today.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-600 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-gray-300">New Baneshwor<br/>Kathmandu, Nepal</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-600 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-gray-300">+977-1-4782945<br/>+977-9851234567</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-600 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-gray-300">info@educonsultpro.com</p>
              </div>
              
              <div className="text-center">
                <div className="bg-orange-600 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Hours</h3>
                <p className="text-gray-300">Mon-Fri: 9AM-6PM<br/>Sat: 9AM-4PM</p>
              </div>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/demo">
                  Request Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900" asChild>
                <Link href="/auth">Platform Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="bg-blue-600 rounded-lg p-2">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">EduConsult Pro</span>
            </div>
            <p className="mb-4">Comprehensive platform connecting consultancies and students for seamless education management</p>
            <p className="text-sm">© 2024 EduConsult Pro. All rights reserved. | Integrated Consultancy & Student Management Platform</p>
          </div>
        </div>
      </footer>
    </div>
  );
}