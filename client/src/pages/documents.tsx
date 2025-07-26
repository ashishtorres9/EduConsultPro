import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Search, Calendar, Upload, CheckCircle, AlertTriangle } from "lucide-react";

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const { data: documents, isLoading } = useQuery({
    queryKey: ["/api/documents"],
  });

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "passport": return "🛂";
      case "ielts": case "toefl": return "📝";
      case "transcript": return "🎓";
      case "sop": return "📄";
      case "financial_proof": return "💰";
      case "citizenship": return "🏛️";
      case "photo": return "📸";
      case "cv": return "📋";
      case "recommendation": return "✍️";
      default: return "📎";
    }
  };

  const getStatusColor = (verified: boolean, expiryDate?: string) => {
    if (!verified) return "bg-yellow-100 text-yellow-700";
    if (expiryDate && new Date(expiryDate) < new Date()) return "bg-red-100 text-red-700";
    return "bg-green-100 text-green-700";
  };

  const getStatusText = (verified: boolean, expiryDate?: string) => {
    if (!verified) return "Pending Verification";
    if (expiryDate && new Date(expiryDate) < new Date()) return "Expired";
    return "Verified";
  };

  if (isLoading) {
    return (
      <MainLayout title="Documents">
        <div className="space-y-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Documents">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Document Management</h2>
            <p className="text-gray-600">Track and verify student documents</p>
          </div>
          <Button className="bg-primary hover:bg-primary-dark">
            <Upload className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="ielts">IELTS</SelectItem>
                  <SelectItem value="toefl">TOEFL</SelectItem>
                  <SelectItem value="transcript">Transcript</SelectItem>
                  <SelectItem value="sop">Statement of Purpose</SelectItem>
                  <SelectItem value="financial_proof">Financial Proof</SelectItem>
                  <SelectItem value="citizenship">Citizenship</SelectItem>
                  <SelectItem value="photo">Photo</SelectItem>
                  <SelectItem value="cv">CV/Resume</SelectItem>
                  <SelectItem value="recommendation">Recommendation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Documents Grid */}
        {!documents || (Array.isArray(documents) && documents.length === 0) ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No documents found</h3>
                <p className="mt-1 text-sm text-gray-500">Documents will appear here once students upload them.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents && Array.isArray(documents) && documents.map((document: any) => (
              <Card key={document.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">
                        {getDocumentIcon(document.type)}
                      </div>
                      <div>
                        <CardTitle className="text-lg capitalize">
                          {document.type.replace('_', ' ')}
                        </CardTitle>
                        <p className="text-sm text-gray-500 line-clamp-1">{document.fileName}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(document.verified, document.expiryDate)}>
                      {getStatusText(document.verified, document.expiryDate)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      <span className="font-medium">Uploaded:</span>
                      <span className="ml-1 text-gray-600">
                        {new Date(document.uploadedAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    {document.expiryDate && (
                      <div className="flex items-center text-sm">
                        <AlertTriangle className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="font-medium">Expires:</span>
                        <span className="ml-1 text-gray-600">
                          {new Date(document.expiryDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    
                    {document.verified && (
                      <div className="flex items-center text-sm text-green-600">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        <span>Verified by system</span>
                      </div>
                    )}
                    
                    <div className="pt-3 border-t border-gray-100 space-y-2">
                      <Button variant="outline" size="sm" className="w-full">
                        View Document
                      </Button>
                      {!document.verified && (
                        <Button size="sm" className="w-full">
                          Mark as Verified
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}