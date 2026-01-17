import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent } from "@/components/ui/card";
import { CounselingWizard } from "@/components/counseling/CounselingWizard";
import { AIChat } from "@/components/counseling/AIChat";
import { counselingService, StudentProfile } from "@/services/counselingService";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

export default function CounselingPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [studentId, setStudentId] = useState<string | null>(null);

  // Get student ID from URL params or use current user's student ID
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('studentId');
    if (id) {
      setStudentId(id);
    } else {
      // Try to get from current user context
      // For now, we'll require studentId in URL
    }
  }, []);

  const { data: initialProfile, isLoading } = useQuery({
    queryKey: ['/api/counseling/profile', studentId],
    queryFn: async () => {
      if (!studentId) return null;
      return await counselingService.getProfile(studentId);
    },
    enabled: !!studentId,
  });

  const handleComplete = async (profile: StudentProfile) => {
    if (!studentId) {
      toast({
        title: "Error",
        description: "Student ID is required",
        variant: "destructive",
      });
      return;
    }

    try {
      await counselingService.saveProfile(studentId, profile);
      queryClient.invalidateQueries({ queryKey: ['/api/students'] });
      queryClient.invalidateQueries({ queryKey: ['/api/counseling/profile', studentId] });
      
      toast({
        title: "Success",
        description: "Counselling profile saved successfully. Student status updated.",
      });

      // Navigate to student dashboard or students list
      setLocation('/students');
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save counselling profile",
        variant: "destructive",
      });
    }
  };

  if (!studentId) {
    return (
      <MainLayout title="Counseling">
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-gray-600">
              Please provide a student ID to start counselling.
            </p>
          </CardContent>
        </Card>
      </MainLayout>
    );
  }

  if (isLoading) {
    return (
      <MainLayout title="Counseling">
        <Card>
          <CardContent className="p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/4"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </CardContent>
        </Card>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Counseling Session">
      <div className="space-y-6">
        <CounselingWizard
          initialProfile={initialProfile || undefined}
          onComplete={handleComplete}
        />
        <AIChat />
      </div>
    </MainLayout>
  );
}

