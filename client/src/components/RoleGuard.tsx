import { ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";

interface RoleGuardProps {
  children: ReactNode;
  allowedRoles?: string[];
  resource?: string;
  action?: string;
  fallback?: ReactNode;
}

export function RoleGuard({ 
  children, 
  allowedRoles, 
  resource, 
  action, 
  fallback = null 
}: RoleGuardProps) {
  const { user, hasRole, canAccess } = useAuth();

  if (!user) {
    return <>{fallback}</>;
  }

  // Check by allowed roles
  if (allowedRoles && !hasRole(allowedRoles)) {
    return <>{fallback}</>;
  }

  // Check by resource and action
  if (resource && action && !canAccess(resource, action)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

// Convenience components for common role checks
export function AdminOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}

export function ConsultantOrAdmin({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin', 'consultant']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}

export function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['client']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}