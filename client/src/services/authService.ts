import { apiRequest } from "@/lib/queryClient";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'admin' | 'consultant' | 'client';
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'consultant' | 'client';
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<User> {
    const response = await apiRequest("POST", "/api/login", credentials);
    return await response.json();
  },

  async register(userData: RegisterData): Promise<User> {
    const response = await apiRequest("POST", "/api/register", userData);
    return await response.json();
  },

  async logout(): Promise<void> {
    await apiRequest("POST", "/api/logout");
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await fetch("/api/user", {
        credentials: "include",
      });
      
      if (response.status === 401) {
        return null;
      }
      
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }
      
      return await response.json();
    } catch (error) {
      return null;
    }
  }
};