# Nepal Education Consultancy Management System (CMST)

## Overview

This application is a comprehensive dual-purpose platform serving both as an education consultancy management system AND a student portal for the Nepali market. The unified platform provides synchronized workflows where consultancies manage the complete student lifecycle while students actively track their progress through an integrated portal. The system supports students seeking education abroad in key destination countries (Japan, Korea, Canada, Australia, USA, UK, Germany, New Zealand) with role-based access control ensuring consultancies and students see appropriate information. Features include Nepal-specific compliance, currency support (NPR), local communication preferences (SMS/WhatsApp), and integration with Nepal's education ecosystem. The project incorporates successful features from international platforms like Meritto, Agentcis, and SwiftAMS, enhanced with AI and automation capabilities for improved efficiency and insights.

## Dual-Purpose Architecture

### Consultancy Portal
- Complete student lifecycle management
- University partnership tracking  
- Commission and revenue analytics
- Team collaboration tools
- Automated workflows and notifications
- Document verification and processing

### Student Portal
- Application status tracking
- Document upload and management
- Visa progress monitoring
- Direct consultant communication
- Pre-departure resources
- Personal dashboard with journey timeline

### Synchronized Processes
- Real-time status updates between consultancy and student views
- Role-based access control (admin, consultant, student)
- Unified document management with consultancy oversight
- Integrated communication hub
- Shared application pipeline with different access levels

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS with custom design system variables
- **UI Components**: shadcn/ui built on Radix UI
- **State Management**: TanStack Query (React Query) for server state
- **Build Tool**: Vite
- **Service Layer**: Dedicated API services per domain
- **Utilities**: Shared utilities for formatting and constants

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Passport.js with local strategy (session-based)
- **Password Security**: Node.js crypto module with scrypt hashing
- **Session Management**: Express sessions with PostgreSQL store
- **API Design**: RESTful endpoints
- **Controllers**: Domain-specific controllers
- **Middleware**: Custom authentication and authorization

### Database Architecture
- **Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM
- **Schema Management**: Drizzle Kit

### Key Components & Features
- **Authentication System**: Session-based, role-based access control (admin, consultant, client), secure password hashing.
- **Student Lifecycle Management**: Comprehensive student registration, counseling history, status tracking (Inquiry to Departure), automated follow-ups, student self-service portal.
- **University & Course Database**: Detailed university and course information for target countries, commission tracking, AI-powered "Best Fit" recommendation engine.
- **Document Management System**: Upload, categorize, and securely store documents; expiry alerts, one-click export.
- **Visa & Application Tracking**: Real-time status updates, required document checklists, embassy communication logs, interview preparation.
- **Communication Hub**: Internal team chat, student portal integration, bulk SMS/Email via Nepali gateways (MNotify, Sparrow SMS), WhatsApp integration.
- **Financial & Commission Management**: Fee collection (NPR/USD), installment plans, university commission auto-calculation, agent payout scheduling.
- **Analytics & Reporting**: Enrollment trends, destination country analysis, revenue, commission reports, agent performance, visa success rates.
- **AI & Automation**: AI Chatbot (Anthropic Claude), Voice-to-Text Transcription (Nepali/English), Smart Email Automation (SendGrid), Deadline Prediction Engine.
- **Leads Management**: Multi-channel lead capture, qualification, nurturing, and conversion pipeline.
- **Mobile Dashboard**: Optimized for owners with Nepal-specific metrics (NPR/USD revenue, destination breakdown, KPIs like visa success rates), agent performance leaderboards, and commission management.

## External Dependencies

### Frontend Dependencies
- `@tanstack/react-query`
- `@radix-ui/*`
- `wouter`
- `date-fns`
- `tailwindcss`
- `class-variance-authority`

### Backend Dependencies
- `express`
- `passport`
- `drizzle-orm`
- `@neondatabase/serverless`
- `connect-pg-simple`
- `express-session`

### Third-Party Services / Integrations
- Anthropic Claude (for AI Chatbot)
- SendGrid (for Smart Email Automation)
- MNotify (for Nepal SMS gateway)
- Sparrow SMS (for Nepal SMS gateway)
- WhatsApp Business API
- PostgreSQL (via Neon serverless)
```