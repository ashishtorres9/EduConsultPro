# Nepal Education Consultancy Management System (CMST)

## Overview

This is a comprehensive education consultancy management application specifically designed for Nepal's education consulting market. Built with React, TypeScript, Express.js, and PostgreSQL, the application helps education consultancies manage student lifecycles, university partnerships, visa applications, document management, and comprehensive reporting. The system supports students seeking education abroad in countries like Japan, Korea, Canada, Australia, USA, UK, Germany, and New Zealand.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### Database Schema Synchronization (January 26, 2025)
- Fixed critical database synchronization issues
- Added missing `branch_office` column to users table
- Created all missing education-specific tables:
  - students (extended student information)
  - universities (partner universities database)
  - courses (university courses with fees and requirements)
  - applications (university applications tracking)
  - documents (document management system)
  - counseling_sessions (counseling history tracking)
  - visa_applications (visa process management)
  - payments (fee collection and tracking)
  - follow_ups (automated follow-up system)
  - communications (communication logs)
- Created all required PostgreSQL enums for data integrity
- Fixed TypeScript compilation errors in schema and storage layers
- Database now fully operational with 21 tables

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom design system variables
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized builds
- **Service Layer**: Dedicated API services for each domain (authService, clientService, projectService, reportService)
- **Utilities**: Shared utilities for date formatting, constants, and helper functions

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Passport.js with local strategy using session-based auth
- **Password Security**: Node.js crypto module with scrypt hashing and salt
- **Session Management**: Express sessions with PostgreSQL store
- **API Design**: RESTful endpoints with proper error handling
- **Controllers**: Separated business logic into domain-specific controllers
- **Middleware**: Custom authentication and authorization middleware
- **Storage Layer**: Centralized data access through storage abstraction layer

### Database Architecture
- **Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with TypeScript-first approach
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Connection pooling with @neondatabase/serverless

## Key Components

### Authentication System
- Session-based authentication with secure password hashing
- Role-based access control (admin, consultant, client)
- Protected routes on both frontend and backend
- User registration and login with form validation

### Student Lifecycle Management
- Complete student registration with photo, citizenship, passport details
- Counseling history tracking with notes and career preferences
- Status tracking: Inquiry → Counseling → Document Prep → University App → Visa → Departure
- Automated follow-up reminders via SMS/email
- Student portal for status updates and document uploads

### University & Course Database
- Comprehensive database of partner universities in target countries
- Course-wise details including fees, duration, intake dates, requirements
- Commission tracking per university/agent
- AI-powered "Best Fit" recommendation engine based on student criteria

### Document Management System
- Upload and categorize documents (Passport, IELTS, Transcripts, SOP, Financial Proof)
- Document expiry alerts and verification system
- Encrypted digital locker for secure storage
- One-click export for embassy/university submissions

### Visa & Application Tracking
- Real-time status updates for applications and visa processes
- Required documents checklist auto-generated per country
- Embassy communication logs and interview scheduling
- Interview preparation and reminder system

### Communication Hub
- Internal team collaboration tools
- Student portal integration
- Bulk SMS/Email capabilities via Nepali gateways
- WhatsApp integration for automated reminders

### Financial & Commission Management
- Fee collection tracking in NPR and USD
- Installment plan management
- University commission auto-calculation
- Agent payout scheduling and receipt generation

### Analytics & Reporting
- Monthly student enrollment trends
- Top destination countries analysis
- Revenue and commission reports
- Agent performance tracking
- Visa success rate by country

## Data Flow

1. **Authentication Flow**: Users authenticate via Passport.js local strategy, sessions stored in PostgreSQL
2. **API Communication**: Frontend uses TanStack Query for data fetching with custom API client
3. **Database Operations**: Drizzle ORM handles all database interactions with type safety
4. **State Management**: React Query manages server state with optimistic updates
5. **Error Handling**: Centralized error handling on both client and server sides

## External Dependencies

### Frontend Dependencies
- `@tanstack/react-query`: Server state management
- `@radix-ui/*`: Headless UI components
- `wouter`: Lightweight routing
- `date-fns`: Date manipulation
- `tailwindcss`: Utility-first CSS framework
- `class-variance-authority`: Component variant management

### Backend Dependencies
- `express`: Web framework
- `passport`: Authentication middleware
- `drizzle-orm`: TypeScript ORM
- `@neondatabase/serverless`: PostgreSQL driver
- `connect-pg-simple`: PostgreSQL session store
- `express-session`: Session management

### Development Dependencies
- `vite`: Build tool and dev server
- `typescript`: Type checking
- `tsx`: TypeScript execution
- `esbuild`: Fast bundling for production

## Deployment Strategy

### Development
- Vite dev server with HMR for frontend
- tsx for running TypeScript server with hot reload
- Environment variables for database connection
- Replit-specific plugins for development environment

### Production Build
- Vite builds optimized frontend bundle to `dist/public`
- esbuild bundles server code to `dist/index.js`
- Static file serving from Express in production
- Database migrations run via Drizzle Kit

### Database Management
- Schema defined in `shared/schema.ts` for type safety
- Migrations stored in `./migrations` directory
- Database URL configuration via environment variables
- Automated schema synchronization with `db:push` command

## Project Structure

The application follows a well-organized monorepo structure with clear separation of concerns:

### Frontend Structure (`/client`)
```
client/
├── src/
│   ├── components/          # Reusable UI components (shadcn/ui based)
│   ├── pages/              # Page-level components (Dashboard, Clients, Projects, etc.)
│   ├── services/           # API service layer (authService, clientService, etc.)
│   ├── hooks/              # Custom React hooks (useAuth, useToast, etc.)
│   ├── lib/                # Core utilities (queryClient, utils)
│   └── utils/              # Helper functions (formatDate, constants)
```

### Backend Structure (`/server`)
```
server/
├── controllers/            # Business logic controllers
├── middleware/            # Authentication and authorization middleware
├── routes.ts             # API route definitions
├── storage.ts            # Data access layer
├── auth.ts              # Authentication setup
└── db.ts                # Database connection
```

### Shared Structure (`/shared`)
```
shared/
└── schema.ts            # Database schema and TypeScript types
```

The application ensures type safety across the entire stack with shared types between frontend and backend. The authentication system is session-based rather than JWT-based, providing better security for the web application use case. The UI is built with a consistent design system using CSS custom properties for theming.