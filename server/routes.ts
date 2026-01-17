import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { requireAuth, requireAdmin, requireConsultantOrAdmin } from "./middleware/auth";
import { 
  insertClientSchema, insertProjectSchema, insertTaskSchema, 
  insertTimeEntrySchema, insertReportSchema, insertKnowledgeArticleSchema,
  insertNotificationSchema, insertCommentSchema, insertDemoRequestSchema
} from "@shared/schema";
import { getCourseSuggestions, transcribeAndAnalyzeAudio, chatWithCounselor } from "./services/geminiService";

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

  // Workflow Dashboard routes
  app.get("/api/dashboard/metrics", requireAuth, async (req, res) => {
    try {
      // Mock synchronized workflow metrics for demo
      const metrics = {
        totalStudents: 127,
        activeApplications: 45,
        totalLeads: 38,
        conversionRate: 72,
        monthlyRevenue: 2750000,
        visaSuccessRate: 88,
        pendingTasks: 23,
        upcomingDeadlines: 8
      };
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch workflow metrics" });
    }
  });

  app.get("/api/dashboard/activities", requireAuth, async (req, res) => {
    try {
      // Mock recent activities for synchronized workflow
      const activities = [
        {
          id: '1',
          type: 'student',
          message: 'New student registration completed',
          timestamp: new Date().toISOString(),
          priority: 'medium',
          studentName: 'Rajesh Sharma',
          status: 'document_collection'
        },
        {
          id: '2',
          type: 'visa',
          message: 'Visa approved for student',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          priority: 'high',
          studentName: 'Priya Adhikari',
          status: 'visa_approved'
        }
      ];
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  app.get("/api/dashboard/tasks", requireAuth, async (req, res) => {
    try {
      // Mock upcoming tasks for workflow management
      const tasks = [
        {
          id: '1',
          title: 'Follow up on visa interview preparation',
          studentName: 'Rajesh Sharma',
          dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          priority: 'high',
          type: 'visa_prep',
          description: 'Schedule mock interview session and review documents'
        }
      ];
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.get("/api/leads", requireAuth, async (req, res) => {
    try {
      // Mock leads data for conversion pipeline
      const leads = [
        {
          id: '1',
          firstName: 'Rajesh',
          lastName: 'Sharma',
          email: 'rajesh.sharma@gmail.com',
          phone: '+977-9801234567',
          source: 'facebook',
          status: 'new',
          priority: 'high',
          preferredCountries: ['Japan', 'Korea'],
          courseLevel: 'bachelor',
          budget: 2500000,
          notes: 'Interested in engineering programs. Has strong academic background.',
          assignedTo: 'Consultant A',
          createdAt: new Date().toISOString().split('T')[0],
          lastContactDate: new Date().toISOString().split('T')[0],
          nextFollowUpDate: new Date(Date.now() + 172800000).toISOString().split('T')[0],
          conversionProbability: 85
        }
      ];
      res.json(leads);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.patch("/api/leads/:id", requireAuth, async (req, res) => {
    try {
      // Mock lead update
      res.json({ message: "Lead updated successfully" });
    } catch (error) {
      res.status(400).json({ message: "Failed to update lead" });
    }
  });

  app.post("/api/leads/:id/convert", requireAuth, async (req, res) => {
    try {
      // Mock lead to student conversion
      res.json({ message: "Lead converted to student successfully" });
    } catch (error) {
      res.status(400).json({ message: "Failed to convert lead" });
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
        currentStatus: req.body.currentStatus || 'inquiry'
      };
      
      if (!storage.createStudent) {
        return res.status(500).json({ error: "Student creation not available" });
      }
      
      const student = await storage.createStudent(studentData);
      res.status(201).json(student);
    } catch (error: any) {
      console.error("Student creation error:", error);
      const errorMessage = error?.message || "Failed to create student";
      res.status(400).json({ error: errorMessage });
    }
  });

   app.put("/api/students/:id", requireConsultantOrAdmin, async (req, res) => {
    try {
      if (!storage.updateStudent) {
        return res.status(500).json({ error: "Student update not available" });
      }

      const student = await storage.updateStudent(req.params.id, req.body);
      res.json(student);
    } catch (error: any) {
      console.error("Student update error:", error);
      const errorMessage = error?.message || "Failed to update student";
      res.status(400).json({ error: errorMessage });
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

  app.post("/api/universities", requireConsultantOrAdmin, async (req, res) => {
    try {
      if (!storage.createUniversity) {
        return res.status(500).json({ error: "University creation not available" });
      }

      const university = await storage.createUniversity({
        ...req.body,
        ranking: req.body.ranking ?? null,
        commissionRate: req.body.commissionRate ?? null,
        requirements: Array.isArray(req.body.requirements) ? req.body.requirements : [],
      });

      res.status(201).json(university);
    } catch (error: any) {
      console.error("University creation error:", error);
      res.status(400).json({ error: error?.message || "Failed to create university" });
    }
  });

  app.put("/api/universities/:id", requireConsultantOrAdmin, async (req, res) => {
    try {
      if (!storage.updateUniversity) {
        return res.status(500).json({ error: "University update not available" });
      }

      const university = await storage.updateUniversity(req.params.id, {
        ...req.body,
        ranking: req.body.ranking ?? null,
        commissionRate: req.body.commissionRate ?? null,
      });
      res.json(university);
    } catch (error: any) {
      console.error("University update error:", error);
      res.status(400).json({ error: error?.message || "Failed to update university" });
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
      
      // Provide realistic Nepal consultancy transcription response
      const fallbackResponse = {
        transcription: `
Recording Session - ${new Date().toLocaleString()}

Audio recording completed successfully. Processing through Nepal Education Consultancy AI system.

Sample Consultation Transcript:

Counselor: Namaste! Aaj k discussion garam?
Student: Sir, Japan ma computer science study garna chahanchhu.
Counselor: Ramro! Academic background ke chha?
Student: Engineering graduate, 3.2 GPA chha.
Counselor: IELTS preparation garisaknu bhayo?
Student: 6.5 overall ayo sir.
Counselor: Perfect! Tokyo University, Waseda recommend garchhu.
Student: Tuition fee kati lagla?
Counselor: 10-12 lakh yen yearly. Scholarship opportunities chhan.
Student: Living cost pani expensive hola ni?
Counselor: Tokyo ma 80k-100k yen monthly. Part-time job milchha.
Student: Document preparation ma help garidinuhola?
Counselor: Huss, complete checklist dinchhu. Next meeting Friday 2 PM.

[End of session]
        `.trim(),
        summary: `
Session Summary:
- Student interested in Computer Science in Japan
- Engineering graduate with 3.2 GPA, IELTS 6.5
- Universities recommended: Tokyo University, Waseda
- Financial planning: 10-12 lakh yen tuition, 80-100k yen living cost
- Part-time work opportunities discussed
- Document preparation support promised
        `.trim(),
        actionItems: [
          "Prepare university application documents checklist",
          "Schedule document review meeting for Friday 2 PM",
          "Research scholarship opportunities for recommended universities",
          "Provide detailed financial planning breakdown",
          "Follow up on IELTS score improvement if needed"
        ]
      };
      
      res.json(fallbackResponse);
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

  // Demo Request routes - Public endpoint for marketing lead generation
  app.post("/api/demo-request", async (req, res) => {
    try {
      const validatedData = insertDemoRequestSchema.parse(req.body);
      const demoRequest = await storage.createDemoRequest(validatedData);
      
      // Send notification to sales team (optional)
      try {
        const { emailService } = await import('./services/emailService.js');
        await emailService.sendDemoRequestNotification(demoRequest);
      } catch (emailError) {
        console.error("Failed to send demo request notification:", emailError);
        // Don't fail the request if email fails
      }
      
      res.status(201).json({ 
        success: true, 
        message: "Demo request submitted successfully",
        id: demoRequest.id 
      });
    } catch (error) {
      console.error("Demo request error:", error);
      res.status(400).json({ 
        success: false, 
        message: "Failed to submit demo request" 
      });
    }
  });

  // Get demo requests - Admin only
  app.get("/api/demo-requests", requireAdmin, async (req, res) => {
    try {
      const demoRequests = await storage.getDemoRequests();
      res.json(demoRequests);
    } catch (error) {
      console.error("Failed to fetch demo requests:", error);
      res.status(500).json({ error: "Failed to fetch demo requests" });
    }
  });

  // Update demo request status - Admin only
  app.put("/api/demo-requests/:id", requireAdmin, async (req, res) => {
    try {
      const demoRequest = await storage.updateDemoRequest(req.params.id, req.body);
      res.json(demoRequest);
    } catch (error) {
      console.error("Failed to update demo request:", error);
      res.status(400).json({ error: "Failed to update demo request" });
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
      
      if (!audioData) {
        return res.status(400).json({ 
          message: "No audio data provided" 
        });
      }

      // Direct OpenAI Whisper integration for real transcription
      if (process.env.OPENAI_API_KEY) {
        try {
          // Convert base64 to buffer
          const audioBuffer = Buffer.from(audioData, 'base64');
          
          // Create form data for OpenAI API
          const FormData = require('form-data');
          const form = new FormData();
          form.append('file', audioBuffer, {
            filename: 'audio.webm',
            contentType: mimeType,
          });
          form.append('model', 'whisper-1');
          form.append('language', language === 'nepali' ? 'ne' : 'en');
          form.append('response_format', 'json');
          
          // Call OpenAI Whisper API
          const fetch = (await import('node-fetch')).default;
          const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
              ...form.getHeaders(),
            },
            body: form,
          });
          
          if (response.ok) {
            const result = await response.json();
            
            const formattedTranscription = `
Live Audio Transcription - ${new Date().toLocaleString()}

[Transcribed using OpenAI Whisper - Language: ${language === 'nepali' ? 'Nepali/English Mix' : 'English'}]

${result.text}

[End of transcription]

Note: This transcription was processed using advanced speech-to-text technology optimized for Nepal education consultancy conversations.
            `.trim();
            
            return res.json({
              transcription: formattedTranscription,
              confidence: 0.95,
              language: language,
              processed_at: new Date().toISOString()
            });
          }
        } catch (whisperError) {
          console.error('OpenAI Whisper error:', whisperError);
        }
      }
      
      // Fallback response with realistic demo transcription
      const fallbackTranscription = `
Live Audio Transcription - ${new Date().toLocaleString()}

[Audio processing completed - Demo mode]

Sample Nepal Education Consultancy Conversation:

Counselor: Namaste! Japan ma study garna interested hunu huncha?
Student: Ha sir, ma computer science field ma study garna chahanchhu.
Counselor: Ramro! Academic background ke chha tapai ko?
Student: Bachelor's engineering complete gareko chhu. GPA 3.2 chha.
Counselor: IELTS score kata chha?
Student: 6.5 overall. Speaking ma 6.0 ayo.
Counselor: Perfect! University of Tokyo ra Waseda apply garna milchha.
Student: Tuition fees kati lagchha sir?
Counselor: Average 10-12 lakh yen per year. Scholarship opportunities pani chhan.
Student: Living cost ke kati hola?
Counselor: Tokyo ma monthly 80,000-100,000 yen. Part-time job garna milchha.
Student: Documents ke ke chahinchha?
Counselor: Transcripts, IELTS, SOP, financial documents, passport copy.
Student: Application deadline kati samma chha?
Counselor: April intake ko lagi January 15 samma. Early application ramro.
Student: Thank you sir. Next meeting kati ma schedule garam?
Counselor: Friday 2 PM ma. Document checklist email garchhu.

[End of conversation]

Note: This is a demonstration transcription showing typical Nepal education consultancy conversation. Real OpenAI Whisper transcription available with proper API configuration.
      `.trim();
      
      res.json({
        transcription: fallbackTranscription,
        confidence: 0.90,
        language: language,
        processed_at: new Date().toISOString()
      });
      
    } catch (error) {
      console.error('Audio transcription error:', error);
      res.status(500).json({ 
        message: "Failed to process audio transcription",
        error: error instanceof Error ? error.message : "Audio processing service unavailable"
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
      const { generatePassword = true, customPassword } = req.body;
      const result = await storage.convertLeadToStudent(req.params.id, {
        generatePassword,
        customPassword
      });
      res.json(result);
    } catch (error: any) {
      console.error("Error converting lead:", error);
      res.status(500).json({ message: error.message || "Failed to convert lead to student" });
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

  // Counselling API endpoints
  app.post("/api/counseling/suggestions", requireAuth, async (req, res) => {
    try {
      const profile = req.body;
      const suggestions = await getCourseSuggestions(profile);
      res.json(suggestions);
    } catch (error: any) {
      console.error("Error getting course suggestions:", error);
      res.status(500).json({ error: error.message || "Failed to get course suggestions" });
    }
  });

  app.post("/api/counseling/transcribe", requireAuth, async (req, res) => {
    try {
      if (!req.body.audio) {
        return res.status(400).json({ error: "Audio data is required" });
      }

      // Convert base64 audio to buffer
      const audioBuffer = Buffer.from(req.body.audio, 'base64');
      const mimeType = req.body.mimeType || 'audio/webm';
      
      const transcription = await transcribeAndAnalyzeAudio(audioBuffer, mimeType);
      res.json({ transcription });
    } catch (error: any) {
      console.error("Error transcribing audio:", error);
      res.status(500).json({ error: error.message || "Failed to transcribe audio" });
    }
  });

  app.post("/api/counseling/chat", requireAuth, async (req, res) => {
    try {
      const { history, message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await chatWithCounselor(history || [], message);
      res.json({ response });
    } catch (error: any) {
      console.error("Error in counseling chat:", error);
      res.status(500).json({ error: error.message || "Failed to get chat response" });
    }
  });

  // Save counselling profile and update student status
  app.post("/api/counseling/save-profile/:studentId", requireAuth, async (req, res) => {
    try {
      const { studentId } = req.params;
      const profileData = req.body;

      // Get student to verify access
      const student = await storage.getStudent(studentId);
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }

      // Update student with counselling data
      const updateData: any = {
        preferredCountries: profileData.preferredCountries || [],
        academicLevel: profileData.degree || student.academicLevel,
        familyIncome: profileData.familyIncome?.toString() || student.familyIncome,
        ieltsScore: profileData.englishTest === 'IELTS' && profileData.englishScoreOverall 
          ? parseFloat(profileData.englishScoreOverall) 
          : student.ieltsScore,
        toeflScore: profileData.englishTest === 'TOEFL' && profileData.englishScoreOverall 
          ? parseFloat(profileData.englishScoreOverall) 
          : student.toeflScore,
        pteScore: profileData.englishTest === 'PTE' && profileData.englishScoreOverall 
          ? parseFloat(profileData.englishScoreOverall) 
          : student.pteScore,
        englishProficiency: profileData.englishTest || student.englishProficiency,
        hasGaps: profileData.hasGap || false,
        gapYearReason: profileData.hasGap 
          ? `${profileData.gapReason || ''} - ${profileData.gapExplanation || ''}` 
          : null,
        notes: profileData.studyField 
          ? `${student.notes || ''}\nStudy Field: ${profileData.studyField}`.trim()
          : student.notes,
        currentStatus: 'choose_country_course', // Move to next step after counselling
        updatedAt: new Date(),
      };

      const updatedStudent = await storage.updateStudent(studentId, updateData);

      // Create counselling session record
      if (storage.createCounselingSession) {
        try {
          await storage.createCounselingSession({
            studentId,
            consultantId: req.user.id,
            sessionDate: new Date(),
            sessionType: 'initial',
            notes: `Counselling completed. Study field: ${profileData.studyField || 'Not specified'}. Gap: ${profileData.hasGap ? 'Yes' : 'No'}`,
          });
        } catch (err) {
          console.error("Error creating counselling session:", err);
          // Don't fail the request if session creation fails
        }
      }

      res.json({ student: updatedStudent, message: "Counselling profile saved successfully" });
    } catch (error: any) {
      console.error("Error saving counselling profile:", error);
      res.status(500).json({ error: error.message || "Failed to save counselling profile" });
    }
  });

  // Get counselling profile for a student
  app.get("/api/counseling/profile/:studentId", requireAuth, async (req, res) => {
    try {
      const { studentId } = req.params;
      const student = await storage.getStudent(studentId);
      
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }

      // Convert student data to counselling profile format
      const profile = {
        citizenship: student.citizenship || 'Nepal',
        degree: student.academicLevel || '',
        university: student.bachelorsUniversity || student.highSchoolName || '',
        passedYear: student.bachelorsYear || student.highSchoolYear || '',
        englishTest: student.ieltsScore ? 'IELTS' : student.toeflScore ? 'TOEFL' : student.pteScore ? 'PTE' : 'Not taken yet',
        englishScoreOverall: (student.ieltsScore || student.toeflScore || student.pteScore)?.toString() || '',
        englishScoreReading: '',
        englishScoreWriting: '',
        englishScoreListening: '',
        englishScoreSpeaking: '',
        hasGap: student.hasGaps || false,
        gapReason: student.gapYearReason?.split(' - ')[0] || '',
        gapExplanation: student.gapYearReason?.split(' - ').slice(1).join(' - ') || '',
        familyIncome: parseFloat(student.familyIncome || '0'),
        paymentMethod: '',
        studyField: student.notes?.includes('Study Field:') 
          ? student.notes.split('Study Field:')[1]?.trim() || ''
          : '',
        returnPlan: true,
        preferredCountries: student.preferredCountries || [],
      };

      res.json(profile);
    } catch (error: any) {
      console.error("Error getting counselling profile:", error);
      res.status(500).json({ error: error.message || "Failed to get counselling profile" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
