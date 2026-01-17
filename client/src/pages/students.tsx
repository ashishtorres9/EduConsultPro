import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Plus,
  Users,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  FileText,
  Search,
  Eye,
  Pencil,
  MessageCircle,
  MessageSquare,
} from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Students() {
  const [, setLocation] = useLocation();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCommentsDialogOpen, setIsCommentsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [studentData, setStudentData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    citizenship: "",
    passportNumber: "",
    dateOfBirth: "",
    previousEducation: "",
    budget: "",
    preferredCountries: [] as string[],
    careerPreferences: [] as string[],
  });

  const [editData, setEditData] = useState<any | null>(null);
  const [newComment, setNewComment] = useState("");

  const { toast } = useToast();

  const { data: students, isLoading: studentsLoading } = useQuery({
    queryKey: ["/api/students"],
  });

  const { data: consultants } = useQuery({
    queryKey: ["/api/users", { role: "consultant" }],
  });

  const { data: commentsData, refetch: refetchComments } = useQuery<any[]>({
    queryKey: [
      "/api/comments",
      { entityType: "student", entityId: selectedStudent?.id || "" },
    ],
    enabled: !!selectedStudent && isCommentsDialogOpen,
  });

  const createStudentMutation = useMutation({
    mutationFn: async (data: any) => {
      console.log("Mutation called with data:", data);
      try {
        const res = await apiRequest("POST", "/api/students", data);
        console.log("API response status:", res.status, res.ok);
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({ error: "Failed to register student" }));
          console.error("API error:", errorData);
          throw new Error(errorData.error || "Failed to register student");
        }
        const result = await res.json();
        console.log("API success:", result);
        return result;
      } catch (error) {
        console.error("Mutation error:", error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      setIsDialogOpen(false);
      setStudentData({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        password: "",
        phone: "",
        citizenship: "",
        passportNumber: "",
        dateOfBirth: "",
        previousEducation: "",
        budget: "",
        preferredCountries: [],
        careerPreferences: [],
      });
      toast({
        title: "Student registered",
        description: "New student has been successfully registered.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to register student. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateStudentMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!selectedStudent) return;
      const res = await apiRequest("PUT", `/api/students/${selectedStudent.id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      setIsEditDialogOpen(false);
      toast({
        title: "Student updated",
        description: "Student details have been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update student.",
        variant: "destructive",
      });
    },
  });

  const createCommentMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!selectedStudent) return;
      const res = await apiRequest("POST", "/api/comments", {
        entityType: "student",
        entityId: selectedStudent.id,
        content,
      });
      return await res.json();
    },
    onSuccess: () => {
      setNewComment("");
      refetchComments();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add comment.",
        variant: "destructive",
      });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "inquiry": return "bg-gray-100 text-gray-700";
      case "counseling": return "bg-blue-100 text-blue-700";
      case "choose_country_course": return "bg-purple-100 text-purple-700";
      case "document_collection": return "bg-yellow-100 text-yellow-700";
      case "university_application": return "bg-orange-100 text-orange-700";
      case "admission_offer": return "bg-cyan-100 text-cyan-700";
      case "visa_application": return "bg-pink-100 text-pink-700";
      case "visa_approved": return "bg-green-100 text-green-700";
      case "pre_departure_training": return "bg-indigo-100 text-indigo-700";
      case "student_departs": return "bg-emerald-100 text-emerald-700";
      case "alumni_network": return "bg-slate-100 text-slate-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const formatStatus = (status: string) => {
    const statusMap: { [key: string]: string } = {
      "inquiry": "Initial Inquiry",
      "counseling": "Counseling Session", 
      "choose_country_course": "Country & Course Selection",
      "document_collection": "Document Collection",
      "university_application": "University Application",
      "admission_offer": "Admission Offer",
      "visa_application": "Visa Application",
      "visa_approved": "Visa Approved",
      "pre_departure_training": "Pre-Departure Training",
      "student_departs": "Student Departed",
      "alumni_network": "Alumni Network"
    };
    return statusMap[status] || status.split("_").map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log("Form submitted with data:", studentData);
    
    // Validate required fields
    if (!studentData.firstName || !studentData.lastName || !studentData.username || !studentData.email || !studentData.password) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    console.log("Calling mutation...");
    createStudentMutation.mutate(studentData);
  };

  const openViewDialog = (student: any) => {
    setSelectedStudent(student);
    setIsViewDialogOpen(true);
  };

  const openEditDialog = (student: any) => {
    setSelectedStudent(student);
    setEditData({
      firstName: student.firstName || "",
      lastName: student.lastName || "",
      email: student.email || "",
      phone: student.phone || "",
      citizenship: student.citizenship || "",
      currentStatus: student.currentStatus || "inquiry",
      budgetRangeNPR: student.budgetRangeNPR || student.budget || "",
      notes: student.notes || "",
    });
    setIsEditDialogOpen(true);
  };

  const openCommentsDialog = (student: any) => {
    setSelectedStudent(student);
    setIsCommentsDialogOpen(true);
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editData) return;
    updateStudentMutation.mutate(editData);
  };

  const filteredStudents = students && Array.isArray(students) 
    ? students.filter((student: any) => {
        const matchesSearch = searchTerm === "" || 
          `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "all" || student.currentStatus === statusFilter;
        return matchesSearch && matchesStatus;
      })
    : [];

  if (studentsLoading) {
    return (
      <MainLayout title="Students">
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Students">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Student Management</h2>
            <p className="text-gray-600">Manage student registrations and track their progress</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary-dark">
                <Plus className="w-4 h-4 mr-2" />
                Register Student
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Register New Student</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={studentData.firstName}
                      onChange={(e) => setStudentData(prev => ({ ...prev, firstName: e.target.value }))}
                      placeholder="John"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={studentData.lastName}
                      onChange={(e) => setStudentData(prev => ({ ...prev, lastName: e.target.value }))}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      value={studentData.username}
                      onChange={(e) => setStudentData(prev => ({ ...prev, username: e.target.value }))}
                      placeholder="johndoe"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={studentData.email}
                      onChange={(e) => setStudentData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={studentData.phone}
                      onChange={(e) => setStudentData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+977 9841234567"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="citizenship">Citizenship</Label>
                    <Input
                      id="citizenship"
                      value={studentData.citizenship}
                      onChange={(e) => setStudentData(prev => ({ ...prev, citizenship: e.target.value }))}
                      placeholder="Nepali"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="passportNumber">Passport Number</Label>
                    <Input
                      id="passportNumber"
                      value={studentData.passportNumber}
                      onChange={(e) => setStudentData(prev => ({ ...prev, passportNumber: e.target.value }))}
                      placeholder="N12345678"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={studentData.dateOfBirth}
                      onChange={(e) => setStudentData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="previousEducation">Previous Education</Label>
                  <Textarea
                    id="previousEducation"
                    value={studentData.previousEducation}
                    onChange={(e) => setStudentData(prev => ({ ...prev, previousEducation: e.target.value }))}
                    placeholder="Bachelor's in Computer Science from XYZ University"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="budget">Budget (NPR)</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={studentData.budget}
                    onChange={(e) => setStudentData(prev => ({ ...prev, budget: e.target.value }))}
                    placeholder="5000000"
                  />
                </div>

                <div>
                  <Label htmlFor="password">Temporary Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={studentData.password}
                    onChange={(e) => setStudentData(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="Temporary password for student login"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createStudentMutation.isPending}
                  >
                    {createStudentMutation.isPending ? "Registering..." : "Register Student"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search students by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="inquiry">Initial Inquiry</SelectItem>
                  <SelectItem value="counseling">Counseling Session</SelectItem>
                  <SelectItem value="choose_country_course">Country & Course Selection</SelectItem>
                  <SelectItem value="document_collection">Document Collection</SelectItem>
                  <SelectItem value="university_application">University Application</SelectItem>
                  <SelectItem value="admission_offer">Admission Offer</SelectItem>
                  <SelectItem value="visa_application">Visa Application</SelectItem>
                  <SelectItem value="visa_approved">Visa Approved</SelectItem>
                  <SelectItem value="pre_departure_training">Pre-Departure Training</SelectItem>
                  <SelectItem value="student_departs">Student Departed</SelectItem>
                  <SelectItem value="alumni_network">Alumni Network</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Students Grid */}
        {!filteredStudents || filteredStudents.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Users className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No students found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || statusFilter !== "all" 
                    ? "Try adjusting your search or filter criteria."
                    : "Get started by registering your first student."
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student: any) => (
              <Card key={student.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={student.profilePhoto} />
                        <AvatarFallback>
                          {`${student.firstName?.[0] || ""}${student.lastName?.[0] || ""}`.toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">
                          {student.firstName} {student.lastName}
                        </CardTitle>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {student.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <Badge className={getStatusColor(student.currentStatus || "inquiry")}>
                        {formatStatus(student.currentStatus || "inquiry")}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openViewDialog(student)}
                          aria-label="View student"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEditDialog(student)}
                          aria-label="Edit student"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openCommentsDialog(student)}
                          aria-label="Comments"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                        {(student.currentStatus === 'inquiry' || student.currentStatus === 'counseling') && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            onClick={() => setLocation(`/counseling?studentId=${student.id}`)}
                            aria-label="Start counseling"
                            title="Start Counseling"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {student.phone && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Phone className="w-4 h-4 mr-2" />
                        {student.phone}
                      </div>
                    )}
                    
                    {student.citizenship && (
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2" />
                        {student.citizenship}
                      </div>
                    )}
                    
                    {student.previousEducation && (
                      <div className="flex items-center text-sm text-gray-500">
                        <GraduationCap className="w-4 h-4 mr-2" />
                        <span className="line-clamp-1">{student.previousEducation}</span>
                      </div>
                    )}
                    
                    {student.budget && (
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="font-medium">Budget:</span>
                        <span className="ml-1">NPR {Number(student.budget).toLocaleString()}</span>
                      </div>
                    )}
                    
                    <div className="pt-3 border-t border-gray-100 space-y-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => openViewDialog(student)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Profile
                      </Button>
                      {(student.currentStatus === 'inquiry' || student.currentStatus === 'counseling') && (
                        <Button
                          size="sm"
                          className="w-full bg-blue-600 hover:bg-blue-700"
                          onClick={() => setLocation(`/counseling?studentId=${student.id}`)}
                        >
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Start Counseling
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* View Student Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedStudent.profilePhoto} />
                    <AvatarFallback>
                      {`${selectedStudent.firstName?.[0] || ""}${selectedStudent.lastName?.[0] || ""}`.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">
                      {selectedStudent.firstName} {selectedStudent.lastName}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {selectedStudent.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {selectedStudent.phone && (
                    <div className="flex items-center text-gray-700">
                      <Phone className="w-4 h-4 mr-2" />
                      {selectedStudent.phone}
                    </div>
                  )}
                  {selectedStudent.citizenship && (
                    <div className="flex items-center text-gray-700">
                      <MapPin className="w-4 h-4 mr-2" />
                      {selectedStudent.citizenship}
                    </div>
                  )}
                  {selectedStudent.dateOfBirth && (
                    <div className="flex items-center text-gray-700">
                      <FileText className="w-4 h-4 mr-2" />
                      DOB: {selectedStudent.dateOfBirth}
                    </div>
                  )}
                  {selectedStudent.academicLevel && (
                    <div className="flex items-center text-gray-700">
                      <GraduationCap className="w-4 h-4 mr-2" />
                      {selectedStudent.academicLevel}
                    </div>
                  )}
                </div>

                {selectedStudent.notes && (
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-1">
                      Notes
                    </p>
                    <p className="text-sm text-gray-700 whitespace-pre-line">
                      {selectedStudent.notes}
                    </p>
                  </div>
                )}

                {(selectedStudent.currentStatus === 'inquiry' || selectedStudent.currentStatus === 'counseling') && (
                  <div className="pt-4 border-t border-gray-200">
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        setIsViewDialogOpen(false);
                        setLocation(`/counseling?studentId=${selectedStudent.id}`);
                      }}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Start Counseling Session
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Student Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Student</DialogTitle>
            </DialogHeader>
            {editData && (
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-firstName">First Name</Label>
                    <Input
                      id="edit-firstName"
                      value={editData.firstName}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          firstName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-lastName">Last Name</Label>
                    <Input
                      id="edit-lastName"
                      value={editData.lastName}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          lastName: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-email">Email</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      value={editData.email}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-phone">Phone</Label>
                    <Input
                      id="edit-phone"
                      value={editData.phone}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-citizenship">Citizenship</Label>
                    <Input
                      id="edit-citizenship"
                      value={editData.citizenship}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          citizenship: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-status">Current Status</Label>
                    <Select
                      value={editData.currentStatus}
                      onValueChange={(value) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          currentStatus: value,
                        }))
                      }
                    >
                      <SelectTrigger id="edit-status">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inquiry">Initial Inquiry</SelectItem>
                        <SelectItem value="counseling">
                          Counseling Session
                        </SelectItem>
                        <SelectItem value="choose_country_course">
                          Country & Course Selection
                        </SelectItem>
                        <SelectItem value="document_collection">
                          Document Collection
                        </SelectItem>
                        <SelectItem value="university_application">
                          University Application
                        </SelectItem>
                        <SelectItem value="admission_offer">
                          Admission Offer
                        </SelectItem>
                        <SelectItem value="visa_application">
                          Visa Application
                        </SelectItem>
                        <SelectItem value="visa_approved">
                          Visa Approved
                        </SelectItem>
                        <SelectItem value="pre_departure_training">
                          Pre-Departure Training
                        </SelectItem>
                        <SelectItem value="student_departs">
                          Student Departed
                        </SelectItem>
                        <SelectItem value="alumni_network">
                          Alumni Network
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="edit-budget">Budget (NPR)</Label>
                  <Input
                    id="edit-budget"
                    value={editData.budgetRangeNPR}
                    onChange={(e) =>
                      setEditData((prev: any) => ({
                        ...prev,
                        budgetRangeNPR: e.target.value,
                      }))
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="edit-notes">Notes</Label>
                  <Textarea
                    id="edit-notes"
                    rows={3}
                    value={editData.notes}
                    onChange={(e) =>
                      setEditData((prev: any) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsEditDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={updateStudentMutation.isPending}>
                    {updateStudentMutation.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>

        {/* Comments Dialog */}
        <Dialog open={isCommentsDialogOpen} onOpenChange={setIsCommentsDialogOpen}>
          <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Student Comments</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  Comments for{" "}
                  <span className="font-medium">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </span>
                </p>

                <div className="space-y-2 max-h-64 overflow-y-auto border rounded-md p-3 bg-gray-50">
                  {Array.isArray(commentsData) && commentsData.length > 0 ? (
                    commentsData.map((comment) => (
                      <div
                        key={comment.id}
                        className="text-sm border-b border-gray-200 pb-2 mb-2 last:mb-0 last:border-b-0"
                      >
                        <p className="text-gray-800 whitespace-pre-line">
                          {comment.content}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-1">
                          {new Date(comment.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500">
                      No comments yet. Add the first comment below.
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-comment">Add Comment</Label>
                  <Textarea
                    id="new-comment"
                    rows={3}
                    placeholder="Add a note or update about this student..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <Button
                      type="button"
                      size="sm"
                      disabled={!newComment.trim() || createCommentMutation.isPending}
                      onClick={() =>
                        createCommentMutation.mutate(newComment.trim())
                      }
                    >
                      {createCommentMutation.isPending ? "Adding..." : "Add Comment"}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}