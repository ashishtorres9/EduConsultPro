import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { NepalStudentForm } from "@/components/nepal/student-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  MessageCircle,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Calendar,
} from "lucide-react";
import { DESTINATION_COUNTRIES, EDUCATION_LEVELS } from "@/utils/constants";

export default function NepalStudents() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editData, setEditData] = useState<any | null>(null);
  const { toast } = useToast();

  const { data: students, isLoading } = useQuery({
    queryKey: ["/api/students"],
  });

  const addStudentMutation = useMutation({
    mutationFn: async (studentData: any) => {
      console.log("Nepal student mutation called with data:", studentData);
      try {
        const res = await apiRequest("POST", "/api/students", studentData);
        const result = await res.json();
        console.log("Nepal student created successfully:", result);
        return result;
      } catch (error: any) {
        console.error("Nepal student creation error:", error);
        const errorMessage = error?.message || "Failed to register student";
        throw new Error(errorMessage);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      setShowAddForm(false);
      toast({
        title: "Success",
        description: "Student registered successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to register student",
        variant: "destructive",
      });
    },
  });

  const updateStudentMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!selectedStudent) return;
      const res = await apiRequest(
        "PUT",
        `/api/students/${selectedStudent.id}`,
        data,
      );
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
        description: error.message || "Failed to update student",
        variant: "destructive",
      });
    },
  });

  // Safely handle the students data with proper defaults
  const studentsArray = Array.isArray(students) ? students : [];
  
  const filteredStudents = studentsArray.filter((student: any) => {
    const matchesSearch = 
      student.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.phone?.includes(searchTerm);
    
    const matchesStatus = statusFilter === "all" || student.currentStatus === statusFilter;
    
    const matchesCountry = countryFilter === "all" || 
      (student.preferredCountries && student.preferredCountries.includes(countryFilter));
    
    return matchesSearch && matchesStatus && matchesCountry;
  });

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
      currentStatus: student.currentStatus || "inquiry",
      academicLevel: student.academicLevel || "",
      notes: student.notes || "",
    });
    setIsEditDialogOpen(true);
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editData) return;
    updateStudentMutation.mutate(editData);
  };

  const getStatusLabel = (status: string) => {
    const statusMap: { [key: string]: string } = {
      "inquiry": "Initial Inquiry",
      "counseling": "Counseling",
      "document_collection": "Document Collection",
      "university_application": "University Application",
      "admission_offer": "Admission Offer",
      "visa_application": "Visa Application",
      "visa_approved": "Visa Approved",
      "pre_departure": "Pre-Departure",
      "departed": "Departed"
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "inquiry": return "bg-gray-100 text-gray-700";
      case "counseling": return "bg-blue-100 text-blue-700";
      case "document_collection": return "bg-yellow-100 text-yellow-700";
      case "university_application": return "bg-orange-100 text-orange-700";
      case "admission_offer": return "bg-cyan-100 text-cyan-700";
      case "visa_application": return "bg-pink-100 text-pink-700";
      case "visa_approved": return "bg-green-100 text-green-700";
      case "pre_departure": return "bg-indigo-100 text-indigo-700";
      case "departed": return "bg-emerald-100 text-emerald-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <MainLayout title="Nepal Students">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Nepal Students</h1>
            <p className="text-muted-foreground">
              Manage student registrations and track their study abroad journey
            </p>
          </div>
          <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Add New Student
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Register New Student</DialogTitle>
                <DialogDescription>
                  Complete the student information for study abroad consultation
                </DialogDescription>
              </DialogHeader>
              <NepalStudentForm
                onSubmit={(data) => addStudentMutation.mutate(data)}
                isLoading={addStudentMutation.isPending}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search students by name, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="inquiry">Initial Inquiry</SelectItem>
                    <SelectItem value="counseling">Counseling</SelectItem>
                    <SelectItem value="document_collection">Document Collection</SelectItem>
                    <SelectItem value="university_application">University Application</SelectItem>
                    <SelectItem value="visa_application">Visa Application</SelectItem>
                    <SelectItem value="visa_approved">Visa Approved</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={countryFilter} onValueChange={setCountryFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Countries</SelectItem>
                    {DESTINATION_COUNTRIES.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Students ({filteredStudents.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-gray-100 rounded animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredStudents.map((student: any) => (
                  <div key={student.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium">
                              {student.firstName} {student.lastName}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {student.district}, {student.province}
                            </p>
                          </div>
                          <Badge className={getStatusColor(student.currentStatus)}>
                            {getStatusLabel(student.currentStatus)}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <Mail className="w-3 h-3" />
                              {student.email}
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {student.phone}
                            </div>
                          </div>
                          
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Preferred Countries</div>
                            <div className="flex flex-wrap gap-1">
                              {(student.preferredCountries || []).map((country: string) => (
                                <Badge key={country} variant="outline" className="text-xs">
                                  {country}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Academic Level</div>
                            <Badge variant="secondary" className="text-xs">
                              {student.academicLevel || "Not specified"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openViewDialog(student)}
                          aria-label="View student"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditDialog(student)}
                          aria-label="Edit student"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                        {(student.currentStatus === 'inquiry' || student.currentStatus === 'counseling') && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 border-blue-200"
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
                ))}
                {filteredStudents.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No students found matching your criteria
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* View Student Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4 text-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-semibold">
                      {selectedStudent.firstName} {selectedStudent.lastName}
                    </p>
                    <p className="text-muted-foreground">
                      {selectedStudent.district}, {selectedStudent.province}
                    </p>
                  </div>
                  <Badge className={getStatusColor(selectedStudent.currentStatus)}>
                    {getStatusLabel(selectedStudent.currentStatus)}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      <span>{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      <span>{selectedStudent.phone}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <GraduationCap className="w-3 h-3" />
                      <span>{selectedStudent.academicLevel || "Not specified"}</span>
                    </div>
                    {selectedStudent.expectedDeparture && (
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Departure: {selectedStudent.expectedDeparture}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground mb-1">
                    Preferred Countries
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(selectedStudent.preferredCountries || []).map(
                      (country: string) => (
                        <Badge key={country} variant="outline" className="text-xs">
                          {country}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>

                {selectedStudent.notes && (
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">
                      Notes
                    </div>
                    <p className="whitespace-pre-line">{selectedStudent.notes}</p>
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
                        <SelectItem value="counseling">Counseling</SelectItem>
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
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-academicLevel">Academic Level</Label>
                    <Select
                      value={editData.academicLevel}
                      onValueChange={(value) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          academicLevel: value,
                        }))
                      }
                    >
                      <SelectTrigger id="edit-academicLevel">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        {EDUCATION_LEVELS.map((level) => (
                          <SelectItem key={level} value={level}>
                            {level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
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

                <div className="flex justify-end gap-2">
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
      </div>
    </MainLayout>
  );
}