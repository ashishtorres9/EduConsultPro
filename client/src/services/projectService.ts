import { apiRequest } from "@/lib/queryClient";
import type { Project, InsertProject } from "@shared/schema";

export const projectService = {
  async getAllProjects(): Promise<Project[]> {
    const response = await fetch("/api/projects", {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }
    
    return await response.json();
  },

  async getProject(id: string): Promise<Project> {
    const response = await fetch(`/api/projects/${id}`, {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch project");
    }
    
    return await response.json();
  },

  async createProject(projectData: InsertProject): Promise<Project> {
    const response = await apiRequest("POST", "/api/projects", projectData);
    return await response.json();
  },

  async updateProject(id: string, projectData: Partial<InsertProject>): Promise<Project> {
    const response = await apiRequest("PUT", `/api/projects/${id}`, projectData);
    return await response.json();
  },

  async deleteProject(id: string): Promise<void> {
    await apiRequest("DELETE", `/api/projects/${id}`);
  }
};