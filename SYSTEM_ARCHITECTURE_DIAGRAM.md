# CMST System Architecture Diagrams

## 1. High-Level System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        WEB[Web Browser]
        MOB[Mobile Browser]
    end
    
    subgraph "Frontend (React)"
        UI[User Interface]
        AUTH[Authentication]
        DASH[Dashboard]
        WORK[Workflow Manager]
        STUD[Student Portal]
    end
    
    subgraph "Backend (Express.js)"
        API[API Gateway]
        CTRL[Controllers]
        MIDW[Middleware]
        STOR[Storage Layer]
    end
    
    subgraph "External Services"
        AI[Anthropic Claude]
        EMAIL[SendGrid]
        SMS[Nepal SMS Gateway]
        SLACK[Slack API]
        WHISPER[OpenAI Whisper]
    end
    
    subgraph "Database Layer"
        DB[(PostgreSQL)]
        NEON[Neon Serverless]
    end
    
    WEB --> UI
    MOB --> UI
    UI --> AUTH
    UI --> DASH
    UI --> WORK
    UI --> STUD
    
    AUTH --> API
    DASH --> API
    WORK --> API
    STUD --> API
    
    API --> CTRL
    CTRL --> MIDW
    MIDW --> STOR
    
    STOR --> DB
    DB --> NEON
    
    CTRL --> AI
    CTRL --> EMAIL
    CTRL --> SMS
    CTRL --> SLACK
    CTRL --> WHISPER
```

## 2. Database Schema Relationships

```mermaid
erDiagram
    USERS ||--o{ STUDENTS : "assigned_to"
    USERS ||--o{ LEADS : "managed_by"
    STUDENTS ||--o{ APPLICATIONS : "submits"
    STUDENTS ||--o{ DOCUMENTS : "uploads"
    STUDENTS ||--o{ VISA_APPLICATIONS : "applies"
    APPLICATIONS }o--|| UNIVERSITIES : "to"
    UNIVERSITIES ||--o{ COURSES : "offers"
    LEADS ||--o{ LEAD_ACTIVITIES : "has"
    DEMO_REQUESTS ||--o{ USERS : "converts_to"
    
    USERS {
        uuid id PK
        string username
        string email
        enum role
        enum current_status
        array preferred_countries
        uuid assigned_consultant_id FK
    }
    
    STUDENTS {
        uuid id PK
        uuid user_id FK
        enum status
        jsonb journey_progress
        jsonb documents
        timestamp created_at
    }
    
    APPLICATIONS {
        uuid id PK
        uuid student_id FK
        uuid university_id FK
        enum status
        timestamp submitted_at
        timestamp decision_date
    }
    
    UNIVERSITIES {
        uuid id PK
        string name
        string country
        array programs
        decimal tuition_fee
        decimal commission_rate
    }
```

## 3. User Journey Flow

```mermaid
journey
    title Student Journey through CMST
    section Initial Contact
        Demo Request: 5: Student
        Platform Access: 4: Admin
        Initial Consultation: 5: Consultant, Student
    section Planning Phase
        Country Selection: 4: Student, Consultant
        Course Research: 5: Student, Consultant
        University Matching: 5: AI, Consultant
    section Application Phase
        Document Collection: 3: Student
        Document Verification: 4: Consultant
        University Application: 4: Consultant, Student
        Admission Tracking: 5: System
    section Visa Phase
        Visa Application: 3: Student, Consultant
        Interview Preparation: 4: Consultant
        Visa Approval: 5: System, Student
    section Departure
        Pre-departure Training: 5: Consultant, Student
        Travel Arrangements: 4: Student
        Alumni Network: 5: System
```

## 4. Workflow State Machine

```mermaid
stateDiagram-v2
    [*] --> Demo_Request
    Demo_Request --> Demo_Provision
    Demo_Provision --> Platform_Exploration
    Platform_Exploration --> Sales_Discussion
    Sales_Discussion --> Client_Onboarding
    Client_Onboarding --> Active_Usage
    Active_Usage --> [*]
    
    Demo_Request: 45 Requests (78% conversion)
    Demo_Provision: 35 Demos (89% conversion)
    Platform_Exploration: 31 Explorations (72% conversion)
    Sales_Discussion: 22 Discussions (68% conversion)
    Client_Onboarding: 15 Onboardings (95% conversion)
    Active_Usage: 12 Active Clients (₹156L revenue)
```

## 5. Lead Conversion Pipeline

```mermaid
flowchart LR
    subgraph "Lead Sources"
        FB[Facebook: 15]
        WEB[Website: 12]
        REF[Referral: 8]
        EDU[Education Fair: 3]
    end
    
    subgraph "Lead Processing"
        NEW[New Leads: 38]
        QUAL[Qualified: 28]
        PROP[Proposal Sent: 18]
        NEG[Negotiating: 15]
    end
    
    subgraph "Conversion"
        WON[Won: 12]
        LOST[Lost: 6]
        NURTURE[Nurturing: 20]
    end
    
    FB --> NEW
    WEB --> NEW
    REF --> NEW
    EDU --> NEW
    
    NEW --> QUAL
    QUAL --> PROP
    PROP --> NEG
    
    NEG --> WON
    NEG --> LOST
    NEG --> NURTURE
    
    NURTURE --> QUAL
```

## 6. AI Integration Points

```mermaid
graph TD
    subgraph "User Interactions"
        CHAT[Student Chat]
        VOICE[Voice Input]
        DOC[Document Upload]
        EMAIL[Email Composition]
    end
    
    subgraph "AI Processing"
        CLAUDE[Anthropic Claude 4.0]
        WHISPER[OpenAI Whisper]
        NLP[Natural Language Processing]
        ML[Machine Learning Models]
    end
    
    subgraph "AI Outputs"
        RESP[Automated Responses]
        TRANS[Transcriptions]
        RECOM[Recommendations]
        ALERTS[Smart Alerts]
    end
    
    CHAT --> CLAUDE
    VOICE --> WHISPER
    DOC --> NLP
    EMAIL --> CLAUDE
    
    CLAUDE --> RESP
    WHISPER --> TRANS
    NLP --> RECOM
    ML --> ALERTS
    
    RESP --> CHAT
    TRANS --> VOICE
    RECOM --> DOC
    ALERTS --> EMAIL
```

## 7. Security Architecture

```mermaid
graph TB
    subgraph "Client Security"
        HTTPS[HTTPS Encryption]
        CSRF[CSRF Protection]
        XSS[XSS Prevention]
    end
    
    subgraph "Authentication Layer"
        LOGIN[Login System]
        SESSION[Session Management]
        RBAC[Role-Based Access]
        JWT[JWT Tokens]
    end
    
    subgraph "API Security"
        RATE[Rate Limiting]
        VALID[Input Validation]
        SANITIZE[Data Sanitization]
        AUDIT[Audit Logging]
    end
    
    subgraph "Database Security"
        ENCRYPT[Data Encryption]
        BACKUP[Secure Backups]
        ACCESS[Access Control]
        MONITOR[Monitoring]
    end
    
    HTTPS --> LOGIN
    CSRF --> SESSION
    XSS --> RBAC
    
    LOGIN --> RATE
    SESSION --> VALID
    RBAC --> SANITIZE
    JWT --> AUDIT
    
    RATE --> ENCRYPT
    VALID --> BACKUP
    SANITIZE --> ACCESS
    AUDIT --> MONITOR
```

## 8. Deployment Architecture

```mermaid
graph TB
    subgraph "Development Environment"
        DEV_FE[Frontend Dev Server]
        DEV_BE[Backend Dev Server]
        DEV_DB[Local Database]
    end
    
    subgraph "Production Environment"
        PROD_FE[Production Frontend]
        PROD_BE[Production Backend]
        PROD_DB[Neon PostgreSQL]
        CDN[Content Delivery Network]
        LB[Load Balancer]
    end
    
    subgraph "External Services"
        ANTHROPIC[Anthropic API]
        SENDGRID[SendGrid API]
        SLACK_API[Slack API]
        SMS_GW[Nepal SMS Gateway]
    end
    
    DEV_FE --> PROD_FE
    DEV_BE --> PROD_BE
    DEV_DB --> PROD_DB
    
    LB --> PROD_FE
    LB --> PROD_BE
    CDN --> PROD_FE
    
    PROD_BE --> ANTHROPIC
    PROD_BE --> SENDGRID
    PROD_BE --> SLACK_API
    PROD_BE --> SMS_GW
    PROD_BE --> PROD_DB
```

## 9. Communication Flow

```mermaid
sequenceDiagram
    participant S as Student
    participant C as Consultant
    participant SYS as System
    participant AI as AI Services
    participant EXT as External APIs
    
    S->>SYS: Submit Demo Request
    SYS->>C: Notify New Lead
    C->>S: Provide Demo Access
    S->>SYS: Explore Platform
    SYS->>AI: Analyze User Behavior
    AI->>SYS: Provide Insights
    SYS->>C: Send Conversion Tips
    C->>S: Follow up Call
    S->>SYS: Submit Documents
    SYS->>AI: Verify Documents
    AI->>SYS: Validation Results
    SYS->>EXT: Send SMS/Email Updates
    EXT->>S: Receive Notifications
    C->>SYS: Update Student Status
    SYS->>S: Real-time Status Update
```

## 10. Data Flow Architecture

```mermaid
flowchart TD
    subgraph "Data Sources"
        USER_INPUT[User Input]
        FILE_UPLOAD[File Uploads]
        API_DATA[External API Data]
        SYSTEM_GEN[System Generated]
    end
    
    subgraph "Data Processing"
        VALIDATION[Data Validation]
        TRANSFORMATION[Data Transformation]
        ENRICHMENT[AI Enrichment]
        STORAGE[Data Storage]
    end
    
    subgraph "Data Outputs"
        DASHBOARD[Dashboard Views]
        REPORTS[Reports & Analytics]
        NOTIFICATIONS[Notifications]
        EXPORTS[Data Exports]
    end
    
    USER_INPUT --> VALIDATION
    FILE_UPLOAD --> VALIDATION
    API_DATA --> TRANSFORMATION
    SYSTEM_GEN --> ENRICHMENT
    
    VALIDATION --> STORAGE
    TRANSFORMATION --> STORAGE
    ENRICHMENT --> STORAGE
    
    STORAGE --> DASHBOARD
    STORAGE --> REPORTS
    STORAGE --> NOTIFICATIONS
    STORAGE --> EXPORTS
```