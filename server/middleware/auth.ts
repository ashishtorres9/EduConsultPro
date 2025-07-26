import { Request, Response, NextFunction } from "express";

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Authentication required" });
  }
  next();
};

export const requireRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Authentication required" });
    }
    
    if (!roles.includes(req.user!.role)) {
      return res.status(403).json({ message: "Insufficient permissions" });
    }
    
    next();
  };
};

export const requireAdmin = requireRole(['admin']);
export const requireConsultantOrAdmin = requireRole(['admin', 'consultant']);
export const requireClient = requireRole(['client']);

// Resource-based authorization
export const canAccessResource = (resource: string, action: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const permissions: Record<string, Record<string, string[]>> = {
      clients: {
        read: ['admin', 'consultant'],
        create: ['admin', 'consultant'],
        update: ['admin', 'consultant'],
        delete: ['admin'],
      },
      projects: {
        read: ['admin', 'consultant', 'client'],
        create: ['admin', 'consultant'],
        update: ['admin', 'consultant'],
        delete: ['admin'],
      },
      students: {
        read: ['admin', 'consultant'],
        create: ['admin', 'consultant'],
        update: ['admin', 'consultant'],
        delete: ['admin'],
      },
      universities: {
        read: ['admin', 'consultant'],
        create: ['admin'],
        update: ['admin'],
        delete: ['admin'],
      },
      applications: {
        read: ['admin', 'consultant'],
        create: ['admin', 'consultant'],
        update: ['admin', 'consultant'],
        delete: ['admin'],
      },
      documents: {
        read: ['admin', 'consultant'],
        create: ['admin', 'consultant'],
        update: ['admin', 'consultant'],
        delete: ['admin'],
      },
      payments: {
        read: ['admin', 'consultant'],
        create: ['admin', 'consultant'],
        update: ['admin', 'consultant'],
        delete: ['admin'],
      },
    };

    const resourcePermissions = permissions[resource];
    if (!resourcePermissions) {
      return res.status(404).json({ message: "Resource not found" });
    }

    const allowedRoles = resourcePermissions[action];
    if (!allowedRoles || !allowedRoles.includes(req.user!.role)) {
      return res.status(403).json({ message: "Insufficient permissions" });
    }

    next();
  };
};