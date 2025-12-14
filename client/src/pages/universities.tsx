import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Building2,
  Globe,
  MapPin,
  Star,
  Search,
  DollarSign,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Universities() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [universityData, setUniversityData] = useState({
    name: "",
    country: "",
    city: "",
    ranking: "",
    website: "",
    commissionRate: "",
    contactEmail: "",
    description: "",
    requirements: [] as string[],
  });
  const [selectedUniversity, setSelectedUniversity] = useState<any | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editData, setEditData] = useState<any | null>(null);

  const { toast } = useToast();

  const { data: universities, isLoading: universitiesLoading } = useQuery({
    queryKey: ["/api/universities"],
  });

  const createUniversityMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/universities", data);
      console.log(res);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/universities"] });
      setIsDialogOpen(false);
      setUniversityData({
        name: "",
        country: "",
        city: "",
        ranking: "",
        website: "",
        commissionRate: "",
        contactEmail: "",
        description: "",
        requirements: [],
      });
      toast({
        title: "University added",
        description: "New university has been successfully added.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add university. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateUniversityMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!selectedUniversity) return;
      const res = await apiRequest(
        "PUT",
        `/api/universities/${selectedUniversity.id}`,
        data,
      );
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/universities"] });
      setIsEditDialogOpen(false);
      toast({
        title: "University updated",
        description: "University details have been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update university.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createUniversityMutation.mutate({
      ...universityData,
      ranking: universityData.ranking ? parseInt(universityData.ranking) : null,
      commissionRate: universityData.commissionRate ? parseFloat(universityData.commissionRate) : null,
    });
  };

  const popularCountries = ["Japan", "South Korea", "Canada", "Australia", "USA", "UK", "Germany", "New Zealand"];

  const filteredUniversities = universities && Array.isArray(universities) 
    ? universities.filter((university: any) => {
        const matchesSearch = searchTerm === "" || 
          university.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          university.city?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCountry = countryFilter === "all" || university.country === countryFilter;
        return matchesSearch && matchesCountry;
      })
    : [];

  const openViewDialog = (university: any) => {
    setSelectedUniversity(university);
    setIsViewDialogOpen(true);
  };

  const openEditDialog = (university: any) => {
    setSelectedUniversity(university);
    setEditData({
      name: university.name || "",
      country: university.country || "",
      city: university.city || "",
      ranking: university.ranking ?? "",
      website: university.website || "",
      commissionRate: university.commissionRate ?? "",
      contactEmail: university.contactEmail || "",
      description: university.description || "",
    });
    setIsEditDialogOpen(true);
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editData) return;
    updateUniversityMutation.mutate({
      ...editData,
      ranking: editData.ranking ? parseInt(editData.ranking, 10) : null,
      commissionRate: editData.commissionRate
        ? parseFloat(editData.commissionRate)
        : null,
    });
  };

  if (universitiesLoading) {
    return (
      <MainLayout title="Universities">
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
    <MainLayout title="Universities">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">University Database</h2>
            <p className="text-gray-600">Manage partner universities and their details</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary-dark">
                <Plus className="w-4 h-4 mr-2" />
                Add University
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New University</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="name">University Name</Label>
                    <Input
                      id="name"
                      value={universityData.name}
                      onChange={(e) => setUniversityData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Tokyo University"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Select value={universityData.country} onValueChange={(value) => setUniversityData(prev => ({ ...prev, country: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        {popularCountries.map((country) => (
                          <SelectItem key={country} value={country}>{country}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={universityData.city}
                      onChange={(e) => setUniversityData(prev => ({ ...prev, city: e.target.value }))}
                      placeholder="Tokyo"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ranking">World Ranking</Label>
                    <Input
                      id="ranking"
                      type="number"
                      value={universityData.ranking}
                      onChange={(e) => setUniversityData(prev => ({ ...prev, ranking: e.target.value }))}
                      placeholder="150"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                    <Input
                      id="commissionRate"
                      type="number"
                      step="0.1"
                      value={universityData.commissionRate}
                      onChange={(e) => setUniversityData(prev => ({ ...prev, commissionRate: e.target.value }))}
                      placeholder="5.0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="website">Website URL</Label>
                    <Input
                      id="website"
                      type="url"
                      value={universityData.website}
                      onChange={(e) => setUniversityData(prev => ({ ...prev, website: e.target.value }))}
                      placeholder="https://university.edu"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={universityData.contactEmail}
                      onChange={(e) => setUniversityData(prev => ({ ...prev, contactEmail: e.target.value }))}
                      placeholder="admissions@university.edu"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={universityData.description}
                    onChange={(e) => setUniversityData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of the university..."
                    rows={4}
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createUniversityMutation.isPending}>
                    {createUniversityMutation.isPending ? "Adding..." : "Add University"}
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
                    placeholder="Search universities by name or city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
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

        {/* Universities Grid */}
        {!filteredUniversities || filteredUniversities.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Building2 className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No universities found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || countryFilter !== "all" 
                    ? "Try adjusting your search or filter criteria."
                    : "Get started by adding your first partner university."
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUniversities.map((university: any) => (
              <Card key={university.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">{university.name}</CardTitle>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <MapPin className="w-4 h-4 mr-1" />
                        {university.city}, {university.country}
                      </div>
                    </div>
                    {university.ranking && (
                      <Badge variant="secondary" className="ml-2">
                        <Star className="w-3 h-3 mr-1" />
                        #{university.ranking}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {university.description && (
                      <p className="text-sm text-gray-600 line-clamp-3">
                        {university.description}
                      </p>
                    )}
                    
                    {university.website && (
                      <div className="flex items-center text-sm text-blue-600">
                        <Globe className="w-4 h-4 mr-2" />
                        <a href={university.website} target="_blank" rel="noopener noreferrer" className="hover:underline line-clamp-1">
                          {university.website.replace('https://', '').replace('http://', '')}
                        </a>
                      </div>
                    )}
                    
                    {university.commissionRate && (
                      <div className="flex items-center text-sm text-green-600">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Commission: {university.commissionRate}%
                      </div>
                    )}
                    
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => openViewDialog(university)}
                        >
                          View Details
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => openEditDialog(university)}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* View University Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>University Details</DialogTitle>
            </DialogHeader>
            {selectedUniversity && (
              <div className="space-y-4 text-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-semibold">
                      {selectedUniversity.name}
                    </p>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>
                        {selectedUniversity.city}, {selectedUniversity.country}
                      </span>
                    </div>
                  </div>
                  {selectedUniversity.ranking && (
                    <Badge variant="secondary">
                      <Star className="w-3 h-3 mr-1" />
                      #{selectedUniversity.ranking}
                    </Badge>
                  )}
                </div>

                {selectedUniversity.website && (
                  <div className="flex items-center text-blue-600">
                    <Globe className="w-4 h-4 mr-2" />
                    <a
                      href={selectedUniversity.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {selectedUniversity.website}
                    </a>
                  </div>
                )}

                {selectedUniversity.contactEmail && (
                  <div className="text-gray-700">
                    <span className="font-medium">Contact: </span>
                    <span>{selectedUniversity.contactEmail}</span>
                  </div>
                )}

                {selectedUniversity.commissionRate && (
                  <div className="flex items-center text-green-600">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span>Commission: {selectedUniversity.commissionRate}%</span>
                  </div>
                )}

                {selectedUniversity.description && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Description</p>
                    <p className="whitespace-pre-line">
                      {selectedUniversity.description}
                    </p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit University Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit University</DialogTitle>
            </DialogHeader>
            {editData && (
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="edit-name">University Name</Label>
                    <Input
                      id="edit-name"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-country">Country</Label>
                    <Select
                      value={editData.country}
                      onValueChange={(value) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          country: value,
                        }))
                      }
                    >
                      <SelectTrigger id="edit-country">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        {popularCountries.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-city">City</Label>
                    <Input
                      id="edit-city"
                      value={editData.city}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          city: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-ranking">World Ranking</Label>
                    <Input
                      id="edit-ranking"
                      type="number"
                      value={editData.ranking}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          ranking: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-commissionRate">
                      Commission Rate (%)
                    </Label>
                    <Input
                      id="edit-commissionRate"
                      type="number"
                      step="0.1"
                      value={editData.commissionRate}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          commissionRate: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-website">Website URL</Label>
                    <Input
                      id="edit-website"
                      value={editData.website}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          website: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-contactEmail">Contact Email</Label>
                    <Input
                      id="edit-contactEmail"
                      type="email"
                      value={editData.contactEmail}
                      onChange={(e) =>
                        setEditData((prev: any) => ({
                          ...prev,
                          contactEmail: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea
                    id="edit-description"
                    rows={4}
                    value={editData.description}
                    onChange={(e) =>
                      setEditData((prev: any) => ({
                        ...prev,
                        description: e.target.value,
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
                  <Button
                    type="submit"
                    disabled={updateUniversityMutation.isPending}
                  >
                    {updateUniversityMutation.isPending
                      ? "Saving..."
                      : "Save Changes"}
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