# Nepal Education Consultancy Management System (CMST)

## Overview

This is a comprehensive education consultancy management application specifically designed for Nepal's education consulting market, incorporating features from internationally successful platforms like Meritto, Agentcis, and SwiftAMS. Built with React, TypeScript, Express.js, and PostgreSQL, the application helps Nepali education consultancies manage complete student lifecycles, university partnerships, visa applications, document management, and comprehensive reporting. 

The system supports students seeking education abroad in Nepal's top destination countries: Japan, Korea, Canada, Australia, USA, UK, Germany, and New Zealand. It includes Nepal-specific compliance features for Ministry of Social Development requirements, NPR currency support, local communication preferences (SMS/WhatsApp), and integration with Nepal's education ecosystem.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### Nepal-Specific Education Consultancy Transformation (January 26, 2025)
- Transformed application into comprehensive Nepal education consultancy management system
- Enhanced student schema with Nepal-specific fields:
  - Nepali citizenship details, districts, provinces
  - Extended family information (father/mother details)
  - Nepal-focused academic tracking (SEE, +2, Bachelor, Master)
  - WhatsApp integration for local communication preferences
  - NPR/USD budget tracking for international education costs
- Added internationally successful features from top platforms (Meritto, Agentcis, SwiftAMS):
  - Multi-channel lead capture (Facebook, Instagram, Walk-in, Education Fairs)
  - Comprehensive visa application tracking for Japan, Korea, Canada, Australia
  - Partner university management with commission tracking
  - Document management with Nepal-specific requirements
- Created Nepal-specific dashboard with:
  - Ministry of Social Development compliance indicators
  - Nepal destination country analytics (Japan 35%, Canada 28%, Australia 21%)
  - Local consultancy performance metrics in NPR currency
- Implemented role-based access control for education consultancy teams
- Added sample data for 5 Nepal students and 8 partner universities
- Enhanced UI components for Nepal consultancy workflow

### AI & Automation Features Implementation (January 26, 2025)
- Integrated comprehensive AI & Automation suite with 4 core features:
  - **AI Chatbot**: Anthropic Claude integration for instant FAQ responses about intake dates, visa requirements, university information for Japan, Korea, Canada, Australia
  - **Voice-to-Text Transcription**: Nepali/English counseling session recording with automatic transcription, summarization, and action item extraction
  - **Smart Email Automation**: SendGrid integration for automated document reminders, visa approval notifications, and urgent alerts
  - **Deadline Prediction Engine**: AI-powered delay prediction with risk assessment and proactive recommendations
- Created dedicated AI & Automation page with tabbed interface:
  - Interactive chatbot with common questions and real-time responses
  - Voice recording simulation with transcription processing
  - Automation control dashboard with manual triggers and analytics
  - Performance metrics and activity monitoring
- Implemented backend services architecture:
  - AIService with Claude Sonnet 4 model for natural language processing
  - EmailService with SendGrid for automated notifications
  - AutomationService for deadline checking and delay predictions
- Added secure API endpoints with role-based access control
- Integrated navigation with "AI & Automation" menu item featuring "New" badge

### Communication Hub Implementation (January 26, 2025)
- Implemented comprehensive Communication Hub with 4 core components:
  - **Internal Team Chat**: Slack-like interface with channels, real-time messaging, and team collaboration features
  - **Student Portal**: Self-service portal for students to view status, upload documents, track progress, and communicate with counselors
  - **Bulk Messaging**: Multi-channel communication via Email, SMS (MNotify & Sparrow SMS), and WhatsApp with templates and analytics
  - **Nepal-Specific Integrations**: MNotify and Sparrow SMS gateways for local Nepal market compatibility
- Created dedicated communication services architecture:
  - CommunicationService with Nepal SMS gateway integrations (MNotify, Sparrow SMS)
  - WhatsApp Business API integration for instant messaging
  - Team collaboration features with channel-based organization
  - Student self-service portal with document management and progress tracking
- Added comprehensive UI components:
  - Team chat with channels, online status, and real-time messaging simulation
  - Student portal with document checklist, status tracking, and counselor communication
  - Bulk messaging center with recipient filtering, templates, and delivery analytics
  - Communication dashboard with gateway status and activity monitoring
- Integrated navigation with "Communication Hub" menu item featuring "New" badge
- Added API routes for team messaging, bulk communication, and SMS balance checking

### Leads Management Integration (January 26, 2025)
- Implemented comprehensive Leads Management system for Nepal Education Consultancy:
  - **Lead Capture**: Multi-channel lead sources (Website, Facebook, Instagram, Google Ads, Education Fairs, Referrals, Walk-ins)
  - **Lead Qualification**: Advanced scoring system with Nepal-specific educational background tracking
  - **Lead Nurturing**: Automated follow-up reminders, activity tracking, and engagement history
  - **Conversion Pipeline**: Complete lead-to-student conversion workflow with status tracking
- Created dedicated leads database schema:
  - Leads table with comprehensive Nepal student profile fields (district, province, citizenship, education level)
  - Lead activities table for complete interaction history tracking
  - Integration with existing students table for seamless conversion process
- Developed leads management UI:
  - Interactive dashboard with lead statistics and performance metrics
  - Advanced filtering by status, source, priority, and search functionality
  - Lead conversion pipeline with drag-and-drop status updates
  - One-click lead-to-student conversion with automatic data transfer
- Integrated storage layer and API endpoints:
  - Complete CRUD operations for leads and lead activities
  - Lead statistics calculation with conversion rates and follow-up tracking
  - Real-time lead status updates and activity logging
- Added 5 sample Nepal leads with realistic data for demonstration
- Integrated navigation with "Leads Management" menu item featuring "New" badge

### Mobile Dashboard Implementation (January 26, 2025)
- Created mobile-optimized dashboard specifically for Nepal Education Consultancy owners:
  - **Mobile-First Design**: Clean visual hierarchy with progressive information flow optimized for small screens
  - **Nepal-Specific Metrics**: Revenue tracking in NPR/USD, destination country breakdown (Australia, Canada, Japan, Korea)
  - **Education-Focused KPIs**: Student enrollment trends, visa success rates, active applications, Ministry compliance indicators
  - **Agent Performance Leaderboard**: Real-time agent rankings with student enrollment and revenue metrics
  - **Commission Management**: Comprehensive commission tracking and payout scheduling with NPR currency support
- Implemented responsive UI components:
  - Sticky mobile header with hamburger menu navigation
  - Card-based metric display with trend indicators and percentage changes
  - Interactive filtering by time period and destination country
  - Bottom navigation bar for quick access to key features
  - Agent performance cards with avatars and ranking badges
- Integrated with existing data architecture:
  - Real-time data fetching from Nepal dashboard API endpoint
  - Dynamic calculation of enrollment trends and success rates
  - Integration with existing student and university data
  - Contextual Nepal education market metrics and insights
- Added mobile dashboard route with "Mobile" badge in sidebar navigation

### Live Voice Recording Enhancement (January 28, 2025)
- Enhanced voice transcription system with real-time audio processing:
  - **Real Microphone Access**: Web Audio API integration for live recording
  - **Audio File Processing**: Convert recorded audio to base64 for API transmission
  - **Production-Ready Architecture**: Framework for integration with speech-to-text services
  - **Fallback Handling**: Graceful error handling with manual transcription options
  - **Audio Download**: Save recorded sessions as WebM files for offline processing
- Implemented dedicated audio transcription API endpoint:
  - /api/ai/transcribe-audio for processing recorded audio files
  - Support for multiple audio formats and language detection
  - Structured response format with confidence scores and metadata
  - Integration framework for Google Speech API, Azure Speech, AWS Transcribe, OpenAI Whisper
- Enhanced user experience with real-time feedback:
  - Recording timer and audio level visualization
  - Progress indicators during transcription processing
  - Toast notifications for recording status and completion
  - Error handling with alternative input methods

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