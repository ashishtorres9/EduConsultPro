import { apiRequest } from "@/lib/queryClient";
import type { Client, InsertClient } from "@shared/schema";

export const clientService = {
  async getAllClients(): Promise<Client[]> {
    const response = await fetch("/api/clients", {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch clients");
    }
    
    return await response.json();
  },

  async getClient(id: string): Promise<Client> {
    const response = await fetch(`/api/clients/${id}`, {
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch client");
    }
    
    return await response.json();
  },

  async createClient(clientData: InsertClient): Promise<Client> {
    const response = await apiRequest("POST", "/api/clients", clientData);
    return await response.json();
  },

  async updateClient(id: string, clientData: Partial<InsertClient>): Promise<Client> {
    const response = await apiRequest("PUT", `/api/clients/${id}`, clientData);
    return await response.json();
  },

  async deleteClient(id: string): Promise<void> {
    await apiRequest("DELETE", `/api/clients/${id}`);
  }
};