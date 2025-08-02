import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
  Play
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
      scholarships: 'Up to CAD 25,000',
      visaRate: '92%'
    },
    { 
      country: 'Australia', 
      flag: '🇦🇺', 
      programs: 'Medicine, Engineering, Arts',
      scholarships: 'Up to AUD 30,000',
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
      scholarship: '¥1,500,000',
      image: '👨‍🎓'
    },
    {
      name: 'Priya Adhikari',
      university: 'University of Toronto',
      course: 'Business Administration',
      year: '2024',
      scholarship: 'CAD 20,000',
      image: '👩‍🎓'
    },
    {
      name: 'Amit Gurung',
      university: 'University of Melbourne',
      course: 'Engineering',
      year: '2023',
      scholarship: 'AUD 25,000',
      image: '👨‍🎓'
    }
  ];

  const services = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: 'Student Counseling',
      description: 'Expert guidance for course and country selection based on your academic background and career goals.'
    },
    {
      icon: <FileText className="w-8 h-8 text-green-600" />,
      title: 'Document Management',
      description: 'Complete assistance with document preparation, verification, and submission processes.'
    },
    {
      icon: <Plane className="w-8 h-8 text-purple-600" />,
      title: 'Visa Processing',
      description: 'End-to-end visa application support with high success rates and interview preparation.'
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-orange-600" />,
      title: 'University Applications',
      description: 'Strategic application submissions to top universities with scholarship opportunities.'
    },
    {
      icon: <DollarSign className="w-8 h-8 text-emerald-600" />,
      title: 'Financial Planning',
      description: 'Education loan assistance, scholarship guidance, and budget planning for studies abroad.'
    },
    {
      icon: <Globe className="w-8 h-8 text-red-600" />,
      title: 'Pre-Departure Training',
      description: 'Comprehensive orientation sessions covering culture, academics, and practical living tips.'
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
                <Link href="/auth">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/auth">Get Started</Link>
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
                🎓 Nepal's #1 Education Consultancy
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Your Gateway to
                <span className="text-blue-600"> Global Education</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Transform your dreams into reality with our expert guidance. We've successfully placed 2,000+ Nepali students in top universities across Japan, Canada, Australia, and South Korea.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="text-lg px-8 py-4" asChild>
                  <Link href="/auth">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Success Stories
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Complete Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From initial counseling to post-arrival support, we provide end-to-end services for your study abroad journey.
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

      {/* Contact Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
              <p className="text-xl text-gray-300 mb-8">
                Book a free consultation with our expert counselors and take the first step towards your international education.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-blue-400" />
                  <span>New Baneshwor, Kathmandu, Nepal</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-6 h-6 text-blue-400" />
                  <span>+977-1-4782945, +977-9851234567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-6 h-6 text-blue-400" />
                  <span>info@educonsultpro.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-6 h-6 text-blue-400" />
                  <span>Mon-Fri: 9AM-6PM, Sat: 9AM-4PM</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 text-gray-900">
              <h3 className="text-2xl font-bold mb-6">Book Free Consultation</h3>
              <div className="space-y-4">
                <Input placeholder="Full Name" />
                <Input placeholder="Email Address" />
                <Input placeholder="Phone Number" />
                <select className="w-full p-3 rounded-lg border border-gray-300">
                  <option value="">Select Service</option>
                  <option value="counseling">Career Counseling</option>
                  <option value="application">University Application</option>
                  <option value="visa">Visa Assistance</option>
                  <option value="scholarship">Scholarship Guidance</option>
                </select>
                <textarea 
                  placeholder="Tell us about your educational goals..."
                  className="w-full p-3 rounded-lg border border-gray-300 h-24 resize-none"
                ></textarea>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3">
                  Book Free Consultation
                </Button>
              </div>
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
            <p className="mb-4">Empowering Nepali students to achieve global education dreams since 2009</p>
            <p className="text-sm">© 2024 EduConsult Pro. All rights reserved. | Nepal's Premier Education Consultancy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}