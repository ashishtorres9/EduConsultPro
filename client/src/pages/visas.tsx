import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plane, Search, Calendar, MapPin, Clock } from "lucide-react";

export default function Visas() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");

  const { data: visaApplications, isLoading } = useQuery({
    queryKey: ["/api/visa-applications"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "preparing": return "bg-gray-100 text-gray-700";
      case "submitted": return "bg-blue-100 text-blue-700";
      case "under_review": return "bg-yellow-100 text-yellow-700";
      case "approved": return "bg-green-100 text-green-700";
      case "rejected": return "bg-red-100 text-red-700";
      case "interview_scheduled": return "bg-purple-100 text-purple-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getCountryFlag = (country: string) => {
    const flags: { [key: string]: string } = {
      "Japan": "🇯🇵",
      "South Korea": "🇰🇷",
      "Canada": "🇨🇦",
      "Australia": "🇦🇺",
      "USA": "🇺🇸",
      "UK": "🇬🇧",
      "Germany": "🇩🇪",
      "New Zealand": "🇳🇿",
    };
    return flags[country] || "🌍";
  };

  const popularCountries = ["Japan", "South Korea", "Canada", "Australia", "USA", "UK", "Germany", "New Zealand"];

  if (isLoading) {
    return (
      <MainLayout title="Visas">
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
    <MainLayout title="Visas">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Visa Applications</h2>
            <p className="text-gray-600">Track student visa applications and interview schedules</p>
          </div>
          <Button className="bg-primary hover:bg-primary-dark">
            <Plane className="w-4 h-4 mr-2" />
            New Visa Application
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
                    placeholder="Search visa applications..."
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
                  <SelectItem value="preparing">Preparing</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="interview_scheduled">Interview Scheduled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={countryFilter} onValueChange={setCountryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {popularCountries.map((country) => (
                    <SelectItem key={country} value={country}>{country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Visa Applications Grid */}
        {!visaApplications || (Array.isArray(visaApplications) && visaApplications.length === 0) ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Plane className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No visa applications found</h3>
                <p className="mt-1 text-sm text-gray-500">Visa applications will appear here once students start the process.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaApplications && Array.isArray(visaApplications) && visaApplications.map((visa: any) => (
              <Card key={visa.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">
                        {getCountryFlag(visa.country)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{visa.country} Visa</CardTitle>
                        <p className="text-sm text-gray-500">{visa.visaType}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(visa.status)}>
                      {visa.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {visa.embassy && (
                      <div className="flex items-center text-sm">
                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="font-medium">Embassy:</span>
                        <span className="ml-1 text-gray-600">{visa.embassy}</span>
                      </div>
                    )}
                    
                    {visa.applicationDate && (
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="font-medium">Applied:</span>
                        <span className="ml-1 text-gray-600">
                          {new Date(visa.applicationDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    
                    {visa.interviewDate && (
                      <div className="flex items-center text-sm text-purple-600">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="font-medium">Interview:</span>
                        <span className="ml-1">
                          {new Date(visa.interviewDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    
                    {visa.visaNumber && (
                      <div className="p-2 bg-green-50 rounded-md">
                        <div className="flex items-center text-sm text-green-700">
                          <span className="font-medium">Visa Number:</span>
                          <span className="ml-1 font-mono">{visa.visaNumber}</span>
                        </div>
                      </div>
                    )}
                    
                    {visa.notes && (
                      <p className="text-sm text-gray-600 line-clamp-2">{visa.notes}</p>
                    )}
                    
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          Update Status
                        </Button>
                      </div>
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