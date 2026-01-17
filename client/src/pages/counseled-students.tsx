import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Search,
  Eye,
  MessageSquare,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Building,
  CheckCircle,
  Clock,
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { counselingService } from "@/services/counselingService";

export default function CounseledStudents() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [counselingProfile, setCounselingProfile] = useState<any | null>(null);

  // Fetch students who have completed counseling (status is choose_country_course or later)
  const { data: students, isLoading } = useQuery({
    queryKey: ["/api/students"],
  });

  // Filter students who have been counseled
  const counseledStudents = students && Array.isArray(students)
    ? students.filter((student: any) => {
        const status = student.currentStatus || "inquiry";
        return status !== "inquiry" && status !== "counseling";
      })
    : [];

  const filteredStudents = counseledStudents.filter((student: any) => {
    const matchesSearch = searchTerm === "" ||
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || student.currentStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "choose_country_course": return "bg-purple-100 text-purple-700";
      case "document_collection": return "bg-yellow-100 text-yellow-700";
      case "university_application": return "bg-orange-100 text-orange-700";
      case "admission_offer": return "bg-cyan-100 text-cyan-700";
      case "visa_application": return "bg-pink-100 text-pink-700";
      case "visa_approved": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const formatStatus = (status: string) => {
    const statusMap: { [key: string]: string } = {
      "choose_country_course": "Country & Course Selection",
      "document_collection": "Document Collection",
      "university_application": "University Application",
      "admission_offer": "Admission Offer",
      "visa_application": "Visa Application",
      "visa_approved": "Visa Approved",
      "pre_departure_training": "Pre-Departure Training",
      "student_departs": "Student Departed",
    };
    return statusMap[status] || status.split("_").map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
  };

  const openViewDialog = async (student: any) => {
    setSelectedStudent(student);
    setIsViewDialogOpen(true);
    
    // Fetch counseling profile
    try {
      const profile = await counselingService.getProfile(student.id);
      setCounselingProfile(profile);
    } catch (error) {
      console.error("Error fetching counseling profile:", error);
      setCounselingProfile(null);
    }
  };

  if (isLoading) {
    return (
      <MainLayout title="Counseled Students">
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-8 bg-gray-200 rounded w-1/4"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Counseled Students">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Counseled Students</h2>
            <p className="text-gray-600">View and manage students who have completed counseling</p>
          </div>
          <Badge variant="outline" className="text-lg px-4 py-2">
            {counseledStudents.length} Students
          </Badge>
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
                  <SelectItem value="choose_country_course">Country & Course Selection</SelectItem>
                  <SelectItem value="document_collection">Document Collection</SelectItem>
                  <SelectItem value="university_application">University Application</SelectItem>
                  <SelectItem value="admission_offer">Admission Offer</SelectItem>
                  <SelectItem value="visa_application">Visa Application</SelectItem>
                  <SelectItem value="visa_approved">Visa Approved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Students Grid */}
        {filteredStudents.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <GraduationCap className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No counseled students found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || statusFilter !== "all"
                    ? "Try adjusting your search or filter criteria."
                    : "Students who complete counseling will appear here."}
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
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-blue-600" />
                      </div>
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
                    <Badge className={getStatusColor(student.currentStatus || "inquiry")}>
                      {formatStatus(student.currentStatus || "inquiry")}
                    </Badge>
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
                    
                    {student.preferredCountries && student.preferredCountries.length > 0 && (
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2" />
                        {student.preferredCountries.join(", ")}
                      </div>
                    )}
                    
                    {student.academicLevel && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Building className="w-4 h-4 mr-2" />
                        {student.academicLevel}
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
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        onClick={() => setLocation(`/counseling?studentId=${student.id}`)}
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Review Counseling
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* View Student Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Counseled Student Details</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="flex items-center space-x-3 pb-4 border-b">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-blue-600" />
                  </div>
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

                {/* Status and Progress */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-1">Current Status</p>
                    <Badge className={getStatusColor(selectedStudent.currentStatus || "inquiry")}>
                      {formatStatus(selectedStudent.currentStatus || "inquiry")}
                    </Badge>
                  </div>
                  {selectedStudent.preferredCountries && selectedStudent.preferredCountries.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 mb-1">Preferred Countries</p>
                      <div className="flex flex-wrap gap-1">
                        {selectedStudent.preferredCountries.map((country: string) => (
                          <Badge key={country} variant="outline" className="text-xs">
                            {country}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Counseling Profile */}
                {counselingProfile && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Counseling Profile
                    </h3>
                    <div className="space-y-2 text-sm">
                      {counselingProfile.studyField && (
                        <div>
                          <span className="font-medium text-gray-700">Study Field: </span>
                          <span className="text-gray-600">{counselingProfile.studyField}</span>
                        </div>
                      )}
                      {counselingProfile.degree && (
                        <div>
                          <span className="font-medium text-gray-700">Degree Level: </span>
                          <span className="text-gray-600">{counselingProfile.degree}</span>
                        </div>
                      )}
                      {counselingProfile.englishTest && counselingProfile.englishTest !== 'Not taken yet' && (
                        <div>
                          <span className="font-medium text-gray-700">English Test: </span>
                          <span className="text-gray-600">
                            {counselingProfile.englishTest} - {counselingProfile.englishScoreOverall}
                          </span>
                        </div>
                      )}
                      {counselingProfile.hasGap && (
                        <div>
                          <span className="font-medium text-gray-700">Study Gap: </span>
                          <span className="text-gray-600">Yes - {counselingProfile.gapReason}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Contact Info */}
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
                  {selectedStudent.academicLevel && (
                    <div className="flex items-center text-gray-700">
                      <Building className="w-4 h-4 mr-2" />
                      {selectedStudent.academicLevel}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-gray-200 flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setIsViewDialogOpen(false);
                      setLocation(`/students`);
                    }}
                  >
                    View Full Profile
                  </Button>
                  <Button
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      setIsViewDialogOpen(false);
                      setLocation(`/counseling?studentId=${selectedStudent.id}`);
                    }}
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Review Counseling
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}

