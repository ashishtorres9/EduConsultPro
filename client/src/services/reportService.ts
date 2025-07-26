import { apiRequest } from "@/lib/queryClient";
import type { Report, InsertReport } from "@shared/schema";

export const reportService = {
  async getAllReports(projectId?: string): Promise<Report[]> {
    const url = projectId ? `/api/reports?projectId=${projectId}` : "/api/reports";
    const response = await fetch(url, {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch reports");
    }
    
    return await response.json();
  },

  async getReport(id: string): Promise<Report> {
    const response = await fetch(`/api/reports/${id}`, {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch report");
    }
    
    return await response.json();
  },

  async createReport(reportData: InsertReport): Promise<Report> {
    const response = await apiRequest("POST", "/api/reports", reportData);
    return await response.json();
  },

  async updateReport(id: string, reportData: Partial<InsertReport>): Promise<Report> {
    const response = await apiRequest("PUT", `/api/reports/${id}`, reportData);
    return await response.json();
  },

  async deleteReport(id: string): Promise<void> {
    await apiRequest("DELETE", `/api/reports/${id}`);
  },

  async generatePDF(id: string): Promise<Blob> {
    const response = await fetch(`/api/reports/${id}/pdf`, {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to generate PDF");
    }
    
    return await response.blob();
  }
};