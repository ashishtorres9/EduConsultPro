import { createContext, ReactNode, useContext } from "react";
import {
  useQuery,
  useMutation,
  UseMutationResult,
} from "@tanstack/react-query";
import { insertUserSchema, User as SelectUser, InsertUser } from "@shared/schema";
import { getQueryFn, apiRequest, queryClient } from "../lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { USER_ROLES } from "@/utils/constants";
import { useLocation } from "wouter";

type AuthContextType = {
  user: SelectUser | null;
  isLoading: boolean;
  error: Error | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isConsultant: boolean;
  isClient: boolean;
  hasRole: (roles: string[]) => boolean;
  canAccess: (resource: string, action: string) => boolean;
  loginMutation: UseMutationResult<SelectUser, Error, LoginData>;
  logoutMutation: UseMutationResult<void, Error, void>;
  registerMutation: UseMutationResult<SelectUser, Error, InsertUser>;
};

type LoginData = Pick<InsertUser, "username" | "password">;

export const AuthContext = createContext<AuthContextType | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const {
    data: user,
    error,
    isLoading,
  } = useQuery<SelectUser | undefined, Error>({
    queryKey: ["/api/user"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginData) => {
      const res = await apiRequest("POST", "/api/login", credentials);
      return await res.json();
    },
    onSuccess: (user: SelectUser) => {
      queryClient.setQueryData(["/api/user"], user);
      
      // Redirect to consultancy dashboard after successful login
      const urlParams = new URLSearchParams(window.location.search);
      const fromDemo = urlParams.get('from') === 'demo';
      
      if (fromDemo || user.role === 'admin' || user.role === 'consultant') {
        navigate("/dashboard");
      } else if (user.role === 'client') {
        // Student portal - could redirect to student dashboard
        navigate("/dashboard");
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (credentials: InsertUser) => {
      const res = await apiRequest("POST", "/api/register", credentials);
      return await res.json();
    },
    onSuccess: (user: SelectUser) => {
      queryClient.setQueryData(["/api/user"], user);
      
      // Redirect to consultancy dashboard after successful registration
      const urlParams = new URLSearchParams(window.location.search);
      const fromDemo = urlParams.get('from') === 'demo';
      
      if (fromDemo || user.role === 'admin' || user.role === 'consultant') {
        navigate("/dashboard");
      } else if (user.role === 'client') {
        // Student portal - could redirect to student dashboard
        navigate("/dashboard");
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Registration failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/logout");
    },
    onSuccess: () => {
      queryClient.setQueryData(["/api/user"], null);
    },
    onError: (error: Error) => {
      toast({
        title: "Logout failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const hasRole = (roles: string[]) => {
    return user ? roles.includes(user.role) : false;
  };

  const canAccess = (resource: string, action: string): boolean => {
    if (!user) return false;

    const permissions: Record<string, Record<string, string[]>> = {
      clients: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      projects: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT, USER_ROLES.CLIENT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      tasks: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT, USER_ROLES.CLIENT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT, USER_ROLES.CLIENT],
        delete: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
      },
      timeEntries: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT, USER_ROLES.CLIENT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT, USER_ROLES.CLIENT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
      },
      reports: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      knowledge: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT, USER_ROLES.CLIENT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      students: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      universities: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      applications: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      documents: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
      payments: {
        read: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        create: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        update: [USER_ROLES.ADMIN, USER_ROLES.CONSULTANT],
        delete: [USER_ROLES.ADMIN],
      },
    };

    const resourcePermissions = permissions[resource];
    if (!resourcePermissions) return false;

    const allowedRoles = resourcePermissions[action];
    return allowedRoles ? allowedRoles.includes(user.role) : false;
  };

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
        isLoading,
        error,
        isAuthenticated: !!user,
        isAdmin: user?.role === USER_ROLES.ADMIN,
        isConsultant: user?.role === USER_ROLES.CONSULTANT,
        isClient: user?.role === USER_ROLES.CLIENT,
        hasRole,
        canAccess,
        loginMutation,
        logoutMutation,
        registerMutation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
