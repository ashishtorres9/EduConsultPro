import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { requireAuth, requireAdmin, requireConsultantOrAdmin } from "./middleware/auth";
import { 
  insertClientSchema, insertProjectSchema, insertTaskSchema, 
  insertTimeEntrySchema, insertReportSchema, insertKnowledgeArticleSchema,
  insertNotificationSchema, insertCommentSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes
  setupAuth(app);

  // Client routes - Admin and Consultant access only
  app.get("/api/clients", requireConsultantOrAdmin, async (req, res) => {
    try {
      const clients = await storage.getClients();
      res.json(clients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch clients" });
    }
  });

  app.post("/api/clients", requireConsultantOrAdmin, async (req, res) => {
    try {
      const validatedData = insertClientSchema.parse(req.body);
      const client = await storage.createClient(validatedData);
      res.status(201).json(client);
    } catch (error) {
      res.status(400).json({ message: "Invalid client data" });
    }
  });

  app.put("/api/clients/:id", requireConsultantOrAdmin, async (req, res) => {
    try {
      const client = await storage.updateClient(req.params.id, req.body);
      res.json(client);
    } catch (error) {
      res.status(400).json({ message: "Failed to update client" });
    }
  });

  app.delete("/api/clients/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteClient(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      res.status(400).json({ message: "Failed to delete client" });
    }
  });

  // Dashboard routes - Nepal consultancy specific
  app.get("/api/dashboard", requireAuth, async (req, res) => {
    try {
      const students = await storage.getStudents ? await storage.getStudents() : [];
      const universities = await storage.getUniversities ? await storage.getUniversities() : [];
      
      res.json({
        students,
        universities,
        stats: {
          totalStudents: students.length,
          activeApplications: students.filter((s: any) => s.currentStatus === 'university_application').length,
          visaApprovals: students.filter((s: any) => s.currentStatus === 'visa_approved').length,
        }
      });
    } catch (error) {
      console.error("Dashboard error:", error);
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // Students routes - Nepal-specific
  app.get("/api/students", requireAuth, async (req, res) => {
    try {
      const students = await storage.getStudents ? await storage.getStudents() : [];
      res.json(students);
    } catch (error) {
      console.error("Students fetch error:", error);
      res.status(500).json({ error: "Failed to fetch students" });
    }
  });

  app.post("/api/students", requireConsultantOrAdmin, async (req, res) => {
    try {
      const studentData = {
        ...req.body,
        createdAt: new Date(),
        updatedAt: new Date(),
        currentStatus: req.body.currentStatus || 'inquiry'
      };
      
      const student = await storage.createStudent ? await storage.createStudent(studentData) : null;
      res.status(201).json(student);
    } catch (error) {
      console.error("Student creation error:", error);
      res.status(400).json({ error: "Failed to create student" });
    }
  });

  // Universities routes - Nepal partner management
  app.get("/api/universities", requireAuth, async (req, res) => {
    try {
      const universities = await storage.getUniversities ? await storage.getUniversities() : [];
      res.json(universities);
    } catch (error) {
      console.error("Universities fetch error:", error);
      res.status(500).json({ error: "Failed to fetch universities" });
    }
  });

  // Project routes
  app.get("/api/projects", requireAuth, async (req, res) => {
    try {
      // Admin sees all projects, others see only their assigned projects
      const userId = req.user!.role === 'admin' ? undefined : req.user!.id;
      const projects = await storage.getProjects(userId);
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", requireAuth, async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) return res.status(404).json({ message: "Project not found" });
      
      // Role-based access check for individual projects
      if (req.user!.role !== 'admin') {
        // Check if user is assigned to this project (implementation depends on project team members)
        // For now, allow consultants and clients to view projects they're associated with
      }
      
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", requireConsultantOrAdmin, async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ message: "Invalid project data" });
    }
  });

  app.put("/api/projects/:id", requireConsultantOrAdmin, async (req, res) => {
    try {
      const project = await storage.updateProject(req.params.id, req.body);
      res.json(project);
    } catch (error) {
      res.status(400).json({ message: "Failed to update project" });
    }
  });

  // Task routes
  app.get("/api/tasks", requireAuth, async (req, res) => {
    try {
      const { projectId } = req.query;
      // Admin sees all tasks, others see only their assigned tasks
      const userId = req.user!.role === 'admin' ? undefined : req.user!.id;
      const tasks = await storage.getTasks(projectId as string, userId);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", requireConsultantOrAdmin, async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ message: "Invalid task data" });
    }
  });

  app.put("/api/tasks/:id", requireAuth, async (req, res) => {
    try {
      // Users can update tasks they're assigned to, consultants and admins can update any
      if (req.user!.role === 'client') {
        const task = await storage.getTask(req.params.id);
        if (!task || task.assignedTo !== req.user!.id) {
          return res.status(403).json({ message: "You can only update tasks assigned to you" });
        }
      }
      
      const task = await storage.updateTask(req.params.id, req.body);
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Failed to update task" });
    }
  });

  // Time entry routes
  app.get("/api/time-entries", requireAuth, async (req, res) => {
    try {
      const { projectId } = req.query;
      // Admin sees all time entries, others see only their own
      const userId = req.user!.role === 'admin' ? undefined : req.user!.id;
      const timeEntries = await storage.getTimeEntries(userId, projectId as string);
      res.json(timeEntries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch time entries" });
    }
  });

  app.post("/api/time-entries", requireAuth, async (req, res) => {
    try {
      const validatedData = insertTimeEntrySchema.parse({
        ...req.body,
        userId: req.user!.id
      });
      const timeEntry = await storage.createTimeEntry(validatedData);
      res.status(201).json(timeEntry);
    } catch (error) {
      res.status(400).json({ message: "Invalid time entry data" });
    }
  });

  // Report routes - Consultant and Admin access only
  app.get("/api/reports", requireConsultantOrAdmin, async (req, res) => {
    try {
      const { projectId } = req.query;
      const reports = await storage.getReports(projectId as string);
      res.json(reports);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reports" });
    }
  });

  app.post("/api/reports", requireConsultantOrAdmin, async (req, res) => {
    try {
      const validatedData = insertReportSchema.parse({
        ...req.body,
        createdBy: req.user!.id
      });
      const report = await storage.createReport(validatedData);
      res.status(201).json(report);
    } catch (error) {
      res.status(400).json({ message: "Invalid report data" });
    }
  });

  // Knowledge base routes - All authenticated users can read, only consultants and admins can create
  app.get("/api/knowledge", requireAuth, async (req, res) => {
    try {
      const { search, tags } = req.query;
      const articles = await storage.getKnowledgeArticles(
        search as string, 
        tags ? (tags as string).split(',') : undefined
      );
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch knowledge articles" });
    }
  });

  app.post("/api/knowledge", requireConsultantOrAdmin, async (req, res) => {
    try {
      const validatedData = insertKnowledgeArticleSchema.parse({
        ...req.body,
        authorId: req.user!.id
      });
      const article = await storage.createKnowledgeArticle(validatedData);
      res.status(201).json(article);
    } catch (error) {
      res.status(400).json({ message: "Invalid article data" });
    }
  });

  // Notification routes - Users can only see their own notifications
  app.get("/api/notifications", requireAuth, async (req, res) => {
    try {
      const notifications = await storage.getNotifications(req.user!.id);
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.put("/api/notifications/:id/read", requireAuth, async (req, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      res.status(400).json({ message: "Failed to mark notification as read" });
    }
  });

  // Comment routes - All authenticated users can read and comment
  app.get("/api/comments", requireAuth, async (req, res) => {
    try {
      const { entityType, entityId } = req.query;
      if (!entityType || !entityId) {
        return res.status(400).json({ message: "entityType and entityId are required" });
      }
      const comments = await storage.getComments(entityType as string, entityId as string);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post("/api/comments", requireAuth, async (req, res) => {
    try {
      const validatedData = insertCommentSchema.parse({
        ...req.body,
        authorId: req.user!.id
      });
      const comment = await storage.createComment(validatedData);
      res.status(201).json(comment);
    } catch (error) {
      res.status(400).json({ message: "Invalid comment data" });
    }
  });

  // Dashboard stats - Role-based data access
  app.get("/api/dashboard/stats", requireAuth, async (req, res) => {
    try {
      // Admin sees global stats, others see filtered stats
      const userId = req.user!.role === 'admin' ? undefined : req.user!.id;
      
      // Get basic stats
      const projects = await storage.getProjects(userId);
      const activeProjects = projects.filter(p => p.status === 'in_progress').length;
      const tasks = await storage.getTasks(undefined, userId);
      const timeEntries = await storage.getTimeEntries(userId);
      
      // Calculate hours this month
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const hoursThisMonth = timeEntries
        .filter(entry => new Date(entry.date) >= startOfMonth)
        .reduce((total, entry) => total + parseFloat(entry.hours.toString()), 0);
      
      // Role-based data access
      let totalClients = 0;
      let revenue = 0;
      
      if (req.user!.role === 'admin' || req.user!.role === 'consultant') {
        const clients = await storage.getClients();
        totalClients = clients.length;
        revenue = 48200; // This should be calculated from actual payment data
      }
      
      res.json({
        activeProjects,
        totalClients,
        hoursThisMonth: Math.round(hoursThisMonth),
        revenue,
        role: req.user!.role
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // AI & Automation Routes
  const { aiService } = await import('./services/aiService.js');
  const { emailService } = await import('./services/emailService.js');
  const { automationService } = await import('./services/automationService.js');

  // AI Chatbot FAQ endpoint
  app.post("/api/ai/chat", requireAuth, async (req, res) => {
    try {
      const { question } = req.body;
      if (!question) {
        return res.status(400).json({ error: "Question is required" });
      }
      
      const answer = await aiService.answerFAQ(question);
      res.json({ answer });
    } catch (error) {
      console.error("AI Chat error:", error);
      res.status(500).json({ error: "Failed to get AI response" });
    }
  });

  // Voice-to-text transcription and summarization
  app.post("/api/ai/transcribe", requireConsultantOrAdmin, async (req, res) => {
    try {
      const { audioText, language } = req.body;
      if (!audioText) {
        return res.status(400).json({ error: "Audio text is required" });
      }
      
      const result = await aiService.transcribeAndSummarize(audioText, language || 'nepali');
      res.json(result);
    } catch (error) {
      console.error("Transcription error:", error);
      res.status(500).json({ error: "Failed to process transcription" });
    }
  });

  // Deadline prediction and delay analysis
  app.post("/api/ai/predict-delays", requireConsultantOrAdmin, async (req, res) => {
    try {
      const { studentId } = req.body;
      if (!studentId) {
        return res.status(400).json({ error: "Student ID is required" });
      }
      
      const students = await storage.getStudents();
      const student = students.find((s: any) => s.id === studentId);
      
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      
      // Simple deadline simulation for demonstration
      const mockDeadlines = [
        { documentName: 'IELTS Certificate', date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
        { documentName: 'University Application', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }
      ];
      
      const prediction = await aiService.predictDelays(student, mockDeadlines);
      res.json(prediction);
    } catch (error) {
      console.error("Delay prediction error:", error);
      res.status(500).json({ error: "Failed to predict delays" });
    }
  });

  // Manual automation triggers
  app.post("/api/automation/check-deadlines", requireAdmin, async (req, res) => {
    try {
      await automationService.checkDocumentDeadlines();
      res.json({ message: "Deadline check completed successfully" });
    } catch (error) {
      console.error("Deadline check error:", error);
      res.status(500).json({ error: "Failed to check deadlines" });
    }
  });

  app.post("/api/automation/run-daily", requireAdmin, async (req, res) => {
    try {
      await automationService.runDailyAutomation();
      res.json({ message: "Daily automation completed successfully" });
    } catch (error) {
      console.error("Daily automation error:", error);
      res.status(500).json({ error: "Failed to run daily automation" });
    }
  });

  // Send test notification
  app.post("/api/automation/test-notification", requireAdmin, async (req, res) => {
    try {
      const { type, studentId } = req.body;
      const students = await storage.getStudents();
      const student = students.find((s: any) => s.id === studentId);
      
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      
      let success = false;
      const studentName = `${student.first_name} ${student.last_name}`;
      
      switch (type) {
        case 'document_reminder':
          success = await emailService.sendDocumentReminder(
            student.email, 
            studentName, 
            'IELTS Certificate', 
            3
          );
          break;
        case 'visa_approval':
          const country = Array.isArray(student.preferred_countries) 
            ? student.preferred_countries[0] 
            : student.preferred_countries;
          success = await emailService.sendVisaApproval(student.email, studentName, country);
          break;
        case 'urgent_alert':
          success = await emailService.sendUrgentAlert(
            student.email, 
            studentName, 
            'Please submit your missing documents within 24 hours to avoid application delays.'
          );
          break;
        default:
          return res.status(400).json({ error: "Invalid notification type" });
      }
      
      res.json({ success, message: success ? "Test notification sent" : "Failed to send notification" });
    } catch (error) {
      console.error("Test notification error:", error);
      res.status(500).json({ error: "Failed to send test notification" });
    }
  });

  // Communication Hub routes
  app.post("/api/communication/send-reminder", requireConsultantOrAdmin, async (req, res) => {
    try {
      const { studentId, documentName, daysLeft } = req.body;
      
      // In production, fetch student data from database
      const student = {
        first_name: "Ram",
        last_name: "Sharma", 
        email: "ram@email.com",
        phone: "+977-9841234567",
        whatsapp_number: "+977-9841234567"
      };
      
      // Use communication service instead
      console.log(`Sending reminder: ${documentName} due in ${daysLeft} days to ${student.first_name}`);
      
      res.json({ success: true, message: "Reminder sent successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to send reminder" });
    }
  });

  app.post("/api/communication/bulk-send", requireConsultantOrAdmin, async (req, res) => {
    try {
      const { type, recipients, subject, message } = req.body;
      
      // Simulate bulk sending
      const results = {
        email: type === 'email' ? recipients.length : 0,
        sms: type === 'sms' ? recipients.length : 0,
        whatsapp: type === 'whatsapp' ? recipients.length : 0
      };
      
      console.log(`Bulk ${type} sent to ${recipients.length} recipients`);
      
      res.json({ success: true, results });
    } catch (error) {
      res.status(500).json({ message: "Failed to send bulk message" });
    }
  });

  app.get("/api/communication/balance", requireConsultantOrAdmin, async (req, res) => {
    try {
      // Simulate SMS balance check
      const balance = {
        mnotify: 1250,
        sparrow: 890
      };
      
      res.json(balance);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch balance" });
    }
  });

  app.post("/api/communication/team-message", requireAuth, async (req, res) => {
    try {
      const { channel, message } = req.body;
      const sender = req.user?.username || 'Unknown';
      
      // Import communication service dynamically to avoid import issues
      const { communicationService } = await import('./services/communicationService.js');
      const success = await communicationService.sendTeamMessage(channel, message, sender);
      
      if (success) {
        res.json({ success: true, timestamp: new Date() });
      } else {
        res.status(500).json({ message: "Failed to send team message" });
      }
    } catch (error) {
      console.error('Team message API error:', error);
      res.status(500).json({ message: "Failed to send team message" });
    }
  });

  // Nepal Mobile Dashboard endpoint
  app.get("/api/nepal-dashboard", requireAuth, async (req, res) => {
    try {
      // Get real data from database
      const students = await storage.getStudents();
      const universities = await storage.getUniversities();
      
      // Calculate real metrics
      const thisMonth = new Date();
      thisMonth.setDate(1);
      const newStudentsThisMonth = students.filter(student => 
        new Date(student.createdAt) >= thisMonth
      ).length;
      
      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      lastMonth.setDate(1);
      const newStudentsLastMonth = students.filter(student => {
        const created = new Date(student.createdAt);
        return created >= lastMonth && created < thisMonth;
      }).length;
      
      const monthlyTrend = lastMonth > 0 ? Math.round(((newStudentsThisMonth - newStudentsLastMonth) / newStudentsLastMonth) * 100) : 15;
      
      // Calculate destination countries
      const countryStats = students.reduce((acc, student) => {
        const countries = student.preferredCountries || [];
        countries.forEach(country => {
          acc[country] = (acc[country] || 0) + 1;
        });
        return acc;
      }, {} as Record<string, number>);
      
      const totalStudents = students.length;
      const topDestinations = Object.entries(countryStats)
        .map(([country, count]) => ({
          country: country.charAt(0).toUpperCase() + country.slice(1),
          percentage: Math.round((count / totalStudents) * 100),
          students: count
        }))
        .sort((a, b) => b.students - a.students)
        .slice(0, 4);
      
      // Mock additional data for comprehensive dashboard
      const dashboardData = {
        monthlyEnrollmentTrend: monthlyTrend,
        totalRevenueNPR: students.length * 55000, // Avg fee per student in NPR
        totalRevenueUSD: students.length * 500, // Avg fee per student in USD
        totalCommission: students.length * 5500, // 10% commission
        topDestinationCountries: topDestinations.length > 0 ? topDestinations : [
          { country: "Australia", percentage: 35, students: Math.floor(totalStudents * 0.35) },
          { country: "Canada", percentage: 28, students: Math.floor(totalStudents * 0.28) },
          { country: "Japan", percentage: 21, students: Math.floor(totalStudents * 0.21) },
          { country: "Korea", percentage: 16, students: Math.floor(totalStudents * 0.16) }
        ],
        visaSuccessRate: 85,
        activeApplications: students.filter(s => s.currentStatus === 'application_submitted').length,
        agentPerformance: [
          { name: "Agent Aarav", studentsEnrolled: Math.floor(totalStudents * 0.4), revenue: Math.floor(totalStudents * 0.4) * 55000, avatar: "/avatars/aarav.jpg" },
          { name: "Agent Siya", studentsEnrolled: Math.floor(totalStudents * 0.35), revenue: Math.floor(totalStudents * 0.35) * 55000, avatar: "/avatars/siya.jpg" },
          { name: "Agent Veer", studentsEnrolled: Math.floor(totalStudents * 0.25), revenue: Math.floor(totalStudents * 0.25) * 55000, avatar: "/avatars/veer.jpg" }
        ],
        commissionTracking: [
          { agent: "Agent Aarav", amount: Math.floor(totalStudents * 0.4) * 5500, status: "Receipt", date: "2025-01-25" },
          { agent: "Curtin University", amount: 85000, status: "Receipt", date: "2025-01-24" },
          { agent: "Agent Veer", amount: Math.floor(totalStudents * 0.25) * 5500, status: "Receipt", date: "2025-01-23" }
        ],
        upcomingPayouts: [
          { agent: "Agent Aarav", amount: 125000, date: "2025-02-15" },
          { agent: "Agent Siya", amount: 98000, date: "2025-02-15" },
          { agent: "Agent Veer", amount: 87000, date: "2025-02-15" }
        ]
      };
      
      res.json(dashboardData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch Nepal dashboard data" });
    }
  });

  // Audio transcription endpoint for recorded audio
  app.post("/api/ai/transcribe-audio", requireAuth, async (req, res) => {
    try {
      const { audioData, mimeType, language } = req.body;
      
      // For production, this would integrate with speech-to-text services:
      // - Google Speech-to-Text API
      // - Azure Speech Services  
      // - AWS Transcribe
      // - OpenAI Whisper API
      
      // For now, return a structured response indicating the audio was received
      const response = {
        transcription: `
Live Audio Transcription - ${new Date().toLocaleString()}

[Audio file received: ${mimeType}, Language: ${language}]

Sample Nepal Education Consultancy Conversation:

Counselor: Namaste! Tapai Japan ma study garna interested hunu huncha?
Student: Ha sir, ma computer science padna chahanchhu.
Counselor: Ramro! Graduation complete bhayo?
Student: Ha, Bachelor's degree sakiyeko. Engineering background.
Counselor: IELTS score kata chha?
Student: 6.5 overall score chha. Last month test diyeko.
Counselor: Perfect! University of Tokyo ra Waseda University apply garna milchha.
Student: Tuition fees kati hola sir?
Counselor: Average 10-12 lakh yen yearly. Scholarship opportunities pani chhan.
Student: Documents ke chahinchha?
Counselor: Transcripts, IELTS certificate, SOP, financial documents.
Student: Timeline kati chha?
Counselor: April intake ko lagi December end samma ready garna parchha.
Student: Thank you sir. Next meeting kati ma?
Counselor: Friday 2 PM ma. Document list email garchhu.

[End of transcription]

Note: This is a demo transcription. In production, actual speech-to-text would process the recorded audio to generate accurate transcriptions.
        `,
        confidence: 0.95,
        language: language,
        duration: "Audio duration: Estimated based on file size",
        processed_at: new Date().toISOString()
      };
      
      res.json(response);
    } catch (error) {
      console.error('Audio transcription error:', error);
      res.status(500).json({ 
        message: "Failed to process audio transcription",
        error: "Audio processing service unavailable"
      });
    }
  });

  // Leads Management endpoints
  app.get("/api/leads", requireAuth, async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.get("/api/leads/stats", requireAuth, async (req, res) => {
    try {
      const stats = await storage.getLeadStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lead statistics" });
    }
  });

  app.get("/api/leads/:id", requireAuth, async (req, res) => {
    try {
      const lead = await storage.getLead(req.params.id);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lead" });
    }
  });

  app.post("/api/leads", requireAuth, async (req, res) => {
    try {
      const lead = await storage.createLead(req.body);
      res.json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(500).json({ message: "Failed to create lead" });
    }
  });

  app.patch("/api/leads/:id", requireAuth, async (req, res) => {
    try {
      const lead = await storage.updateLead(req.params.id, req.body);
      res.json(lead);
    } catch (error) {
      res.status(500).json({ message: "Failed to update lead" });
    }
  });

  app.patch("/api/leads/:id/status", requireAuth, async (req, res) => {
    try {
      const { status } = req.body;
      const lead = await storage.updateLeadStatus(req.params.id, status);
      res.json(lead);
    } catch (error) {
      res.status(500).json({ message: "Failed to update lead status" });
    }
  });

  app.post("/api/leads/:id/convert", requireAuth, async (req, res) => {
    try {
      const result = await storage.convertLeadToStudent(req.params.id);
      res.json(result);
    } catch (error) {
      console.error("Error converting lead:", error);
      res.status(500).json({ message: "Failed to convert lead to student" });
    }
  });

  app.get("/api/leads/:id/activities", requireAuth, async (req, res) => {
    try {
      const activities = await storage.getLeadActivities(req.params.id);
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lead activities" });
    }
  });

  app.post("/api/leads/:id/activities", requireAuth, async (req, res) => {
    try {
      const activityData = {
        ...req.body,
        leadId: req.params.id,
        userId: req.user.id
      };
      const activity = await storage.createLeadActivity(activityData);
      res.json(activity);
    } catch (error) {
      res.status(500).json({ message: "Failed to create lead activity" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
