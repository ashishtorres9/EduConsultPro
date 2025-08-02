import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Users, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginType, setLoginType] = useState<'consultancy' | 'student'>('consultancy');

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await login(formData.username, formData.password);
      if (result.success) {
        toast({
          title: "Login Successful",
          description: `Welcome back! Redirecting to your ${loginType} dashboard.`,
        });
        
        // Redirect based on user role or login type
        if (result.user?.role === 'admin') {
          setLocation('/dashboard');
        } else if (loginType === 'student') {
          setLocation('/students'); // Student portal
        } else {
          setLocation('/dashboard'); // Consultancy dashboard
        }
      } else {
        toast({
          title: "Login Failed",
          description: result.error || "Invalid credentials. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Login Error",
        description: "An error occurred during login. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 rounded-lg p-2">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">EduConsult Pro</h1>
                  <p className="text-sm text-gray-600">Nepal's Premier Education Consultancy</p>
                </div>
              </div>
            </Link>
            <Link href="/demo">
              <Button variant="outline">Request Demo</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Login Section */}
      <section className="py-20">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Login</h2>
            <p className="text-gray-600">Access your education management platform</p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <Tabs value={loginType} onValueChange={(value) => setLoginType(value as 'consultancy' | 'student')} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="consultancy" className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>Consultancy</span>
                  </TabsTrigger>
                  <TabsTrigger value="student" className="flex items-center space-x-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>Student</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>

            <CardContent>
              <Tabs value={loginType}>
                <TabsContent value="consultancy">
                  <div className="mb-6">
                    <Badge className="bg-blue-100 text-blue-800 mb-2">
                      Consultancy Access
                    </Badge>
                    <p className="text-sm text-gray-600">
                      Complete student lifecycle management, analytics, and team collaboration tools.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="student">
                  <div className="mb-6">
                    <Badge className="bg-purple-100 text-purple-800 mb-2">
                      Student Portal
                    </Badge>
                    <p className="text-sm text-gray-600">
                      Track your application progress, manage documents, and communicate with counselors.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="username">
                    {loginType === 'consultancy' ? 'Email or Username' : 'Student ID or Email'}
                  </Label>
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    placeholder={loginType === 'consultancy' ? 'admin@consultancy.com' : 'your-student-id'}
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className="w-full pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing In...' : `Sign In to ${loginType === 'consultancy' ? 'Consultancy' : 'Student'} Portal`}
                </Button>
              </form>

              <div className="mt-6 text-center space-y-3">
                <Link href="/auth" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot your password?
                </Link>
                
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600 mb-3">
                    {loginType === 'consultancy' ? "Don't have a consultancy account?" : "New student?"}
                  </p>
                  <Link href="/demo">
                    <Button variant="outline" className="w-full">
                      {loginType === 'consultancy' ? 'Request Demo & Account Setup' : 'Contact Your Consultancy'}
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Demo Credentials */}
          <Card className="mt-6 bg-gray-50">
            <CardContent className="pt-6">
              <h3 className="font-medium text-gray-900 mb-3">Demo Credentials</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">Consultancy Admin:</span>
                  <div className="text-gray-600">Email: admin@demo.com | Password: admin123</div>
                </div>
                <div>
                  <span className="font-medium">Student Portal:</span>
                  <div className="text-gray-600">ID: student123 | Password: student123</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}