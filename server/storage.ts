import { 
  users, clients, projects, tasks, timeEntries, reports, 
  knowledgeArticles, notifications, comments, projectTeamMembers,
  students, universities, leads, leadActivities, demoRequests,
  counselingSessions,
  type User, type InsertUser, type Client, type InsertClient,
  type Project, type InsertProject, type Task, type InsertTask,
  type TimeEntry, type InsertTimeEntry, type Report, type InsertReport,
  type KnowledgeArticle, type InsertKnowledgeArticle,
  type Notification, type InsertNotification, type Comment, type InsertComment,
  type Lead, type InsertLead, type LeadActivity, type InsertLeadActivity,
  type DemoRequest, type InsertDemoRequest,
  type InsertCounselingSession
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, ilike, or } from "drizzle-orm";
import crypto from "crypto";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User>;

  // Client methods
  getClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<InsertClient>): Promise<Client>;
  deleteClient(id: string): Promise<void>;

  // Project methods
  getProjects(userId?: string): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  getProjectsByClient(clientId: string): Promise<Project[]>;

  // Task methods
  getTasks(projectId?: string, userId?: string): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task>;
  deleteTask(id: string): Promise<void>;

  // Time entry methods
  getTimeEntries(userId?: string, projectId?: string): Promise<TimeEntry[]>;
  createTimeEntry(timeEntry: InsertTimeEntry): Promise<TimeEntry>;
  updateTimeEntry(id: string, timeEntry: Partial<InsertTimeEntry>): Promise<TimeEntry>;
  deleteTimeEntry(id: string): Promise<void>;

  // Report methods
  getReports(projectId?: string): Promise<Report[]>;
  getReport(id: string): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  updateReport(id: string, report: Partial<InsertReport>): Promise<Report>;
  deleteReport(id: string): Promise<void>;

  // Knowledge base methods
  getKnowledgeArticles(searchTerm?: string, tags?: string[]): Promise<KnowledgeArticle[]>;
  getKnowledgeArticle(id: string): Promise<KnowledgeArticle | undefined>;
  createKnowledgeArticle(article: InsertKnowledgeArticle): Promise<KnowledgeArticle>;
  updateKnowledgeArticle(id: string, article: Partial<InsertKnowledgeArticle>): Promise<KnowledgeArticle>;
  deleteKnowledgeArticle(id: string): Promise<void>;

  // Notification methods
  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;

  // Comment methods
  getComments(entityType: string, entityId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;

  // Leads management methods
  getLeads(): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead>;
  updateLeadStatus(id: string, status: string): Promise<Lead>;
  convertLeadToStudent(leadId: string): Promise<{ lead: Lead; student: any }>;
  getLeadActivities(leadId: string): Promise<LeadActivity[]>;
  createLeadActivity(activity: InsertLeadActivity): Promise<LeadActivity>;
  getLeadStats(): Promise<any>;

  // Demo request methods - B2B marketing lead generation
  getDemoRequests(): Promise<DemoRequest[]>;
  getDemoRequest(id: string): Promise<DemoRequest | undefined>;
  createDemoRequest(demoRequest: InsertDemoRequest): Promise<DemoRequest>;
  updateDemoRequest(id: string, demoRequest: Partial<InsertDemoRequest>): Promise<DemoRequest>;

  // Session store
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning() as User[];
    return user;
  }

  async updateUser(id: string, updateUser: Partial<InsertUser>): Promise<User> {
    const [user] = await db.update(users).set(updateUser).where(eq(users.id, id)).returning();
    return user;
  }

  // Client methods
  async getClients(): Promise<Client[]> {
    return await db.select().from(clients).orderBy(desc(clients.createdAt));
  }

  async getClient(id: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client || undefined;
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const [client] = await db.insert(clients).values(insertClient).returning();
    return client;
  }

  async updateClient(id: string, updateClient: Partial<InsertClient>): Promise<Client> {
    const [client] = await db.update(clients).set(updateClient).where(eq(clients.id, id)).returning();
    return client;
  }

  async deleteClient(id: string): Promise<void> {
    await db.delete(clients).where(eq(clients.id, id));
  }

  // Project methods
  async getProjects(userId?: string): Promise<Project[]> {
    if (userId) {
      const result = await db
        .select({
          id: projects.id,
          name: projects.name,
          description: projects.description,
          clientId: projects.clientId,
          status: projects.status,
          startDate: projects.startDate,
          endDate: projects.endDate,
          estimatedHours: projects.estimatedHours,
          actualHours: projects.actualHours,
          budget: projects.budget,
          createdAt: projects.createdAt,
          updatedAt: projects.updatedAt,
        })
        .from(projects)
        .innerJoin(projectTeamMembers, eq(projects.id, projectTeamMembers.projectId))
        .where(eq(projectTeamMembers.userId, userId))
        .orderBy(desc(projects.createdAt));
      return result;
    }
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(insertProject).returning();
    return project;
  }

  async updateProject(id: string, updateProject: Partial<InsertProject>): Promise<Project> {
    const [project] = await db.update(projects).set(updateProject).where(eq(projects.id, id)).returning();
    return project;
  }

  async deleteProject(id: string): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  async getProjectsByClient(clientId: string): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.clientId, clientId)).orderBy(desc(projects.createdAt));
  }

  // Task methods
  async getTasks(projectId?: string, userId?: string): Promise<Task[]> {
    let query = db.select().from(tasks);
    
    if (projectId && userId) {
      query = query.where(and(eq(tasks.projectId, projectId), eq(tasks.assignedTo, userId))) as any;
    } else if (projectId) {
      query = query.where(eq(tasks.projectId, projectId)) as any;
    } else if (userId) {
      query = query.where(eq(tasks.assignedTo, userId)) as any;
    }
    
    return await query.orderBy(desc(tasks.createdAt));
  }

  async getTask(id: string): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task || undefined;
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db.insert(tasks).values(insertTask).returning();
    return task;
  }

  async updateTask(id: string, updateTask: Partial<InsertTask>): Promise<Task> {
    const [task] = await db.update(tasks).set(updateTask).where(eq(tasks.id, id)).returning();
    return task;
  }

  async deleteTask(id: string): Promise<void> {
    await db.delete(tasks).where(eq(tasks.id, id));
  }

  // Time entry methods
  async getTimeEntries(userId?: string, projectId?: string): Promise<TimeEntry[]> {
    let query = db.select().from(timeEntries);
    
    if (userId && projectId) {
      query = query.where(and(eq(timeEntries.userId, userId), eq(timeEntries.projectId, projectId))) as any;
    } else if (userId) {
      query = query.where(eq(timeEntries.userId, userId)) as any;
    } else if (projectId) {
      query = query.where(eq(timeEntries.projectId, projectId)) as any;
    }
    
    return await query.orderBy(desc(timeEntries.date));
  }

  async createTimeEntry(insertTimeEntry: InsertTimeEntry): Promise<TimeEntry> {
    const [timeEntry] = await db.insert(timeEntries).values(insertTimeEntry).returning();
    return timeEntry;
  }

  async updateTimeEntry(id: string, updateTimeEntry: Partial<InsertTimeEntry>): Promise<TimeEntry> {
    const [timeEntry] = await db.update(timeEntries).set(updateTimeEntry).where(eq(timeEntries.id, id)).returning();
    return timeEntry;
  }

  async deleteTimeEntry(id: string): Promise<void> {
    await db.delete(timeEntries).where(eq(timeEntries.id, id));
  }

  // Report methods
  async getReports(projectId?: string): Promise<Report[]> {
    let query = db.select().from(reports);
    
    if (projectId) {
      query = query.where(eq(reports.projectId, projectId)) as any;
    }
    
    return await query.orderBy(desc(reports.createdAt));
  }

  async getReport(id: string): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report || undefined;
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const [report] = await db.insert(reports).values(insertReport).returning();
    return report;
  }

  async updateReport(id: string, updateReport: Partial<InsertReport>): Promise<Report> {
    const [report] = await db.update(reports).set(updateReport).where(eq(reports.id, id)).returning();
    return report;
  }

  async deleteReport(id: string): Promise<void> {
    await db.delete(reports).where(eq(reports.id, id));
  }

  // Knowledge base methods
  async getKnowledgeArticles(searchTerm?: string, tags?: string[]): Promise<KnowledgeArticle[]> {
    let baseQuery = db.select().from(knowledgeArticles);
    let conditions = [eq(knowledgeArticles.isPublished, true)];
    
    if (searchTerm) {
      conditions.push(
        or(
          ilike(knowledgeArticles.title, `%${searchTerm}%`),
          ilike(knowledgeArticles.content, `%${searchTerm}%`)
        ) as any
      );
    }
    
    return await baseQuery
      .where(and(...conditions))
      .orderBy(desc(knowledgeArticles.createdAt));
  }

  async getKnowledgeArticle(id: string): Promise<KnowledgeArticle | undefined> {
    const [article] = await db.select().from(knowledgeArticles).where(eq(knowledgeArticles.id, id));
    return article || undefined;
  }

  async createKnowledgeArticle(insertArticle: InsertKnowledgeArticle): Promise<KnowledgeArticle> {
    const [article] = await db.insert(knowledgeArticles).values(insertArticle).returning();
    return article;
  }

  async updateKnowledgeArticle(id: string, updateArticle: Partial<InsertKnowledgeArticle>): Promise<KnowledgeArticle> {
    const [article] = await db.update(knowledgeArticles).set(updateArticle).where(eq(knowledgeArticles.id, id)).returning();
    return article;
  }

  async deleteKnowledgeArticle(id: string): Promise<void> {
    await db.delete(knowledgeArticles).where(eq(knowledgeArticles.id, id));
  }

  // Notification methods
  async getNotifications(userId: string): Promise<Notification[]> {
    return await db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt));
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(notifications).values(insertNotification).returning();
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, id));
  }

  // Comment methods
  async getComments(entityType: string, entityId: string): Promise<Comment[]> {
    return await db
      .select()
      .from(comments)
      .where(and(eq(comments.entityType, entityType), eq(comments.entityId, entityId)))
      .orderBy(desc(comments.createdAt));
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const [comment] = await db.insert(comments).values(insertComment).returning() as Comment[];
    return comment;
  }
  // Nepal Education Consultancy specific methods

  async getStudents(): Promise<any[]> {
    try {
      return await db.select().from(students);
    } catch (error) {
      console.error("Error fetching students:", error);
      return [];
    }
  }

  async getStudent(id: string): Promise<any | undefined> {
    try {
      const [student] = await db.select().from(students).where(eq(students.id, id));
      return student || undefined;
    } catch (error) {
      console.error("Error fetching student:", error);
      return undefined;
    }
  }

  async createStudent(studentData: any): Promise<any> {
    try {
      let userId: string | undefined = undefined;

      // Create user if username and password are provided
      if (studentData.username && studentData.password) {
        const { scrypt, randomBytes } = await import("crypto");
        const { promisify } = await import("util");
        const scryptAsync = promisify(scrypt);

        const hashPassword = async (password: string) => {
          const salt = randomBytes(16).toString("hex");
          const buf = (await scryptAsync(password, salt, 64)) as Buffer;
          return `${buf.toString("hex")}.${salt}`;
        };

        // Check if username already exists
        const existingUser = await this.getUserByUsername(studentData.username);
        if (existingUser) {
          throw new Error("Username already exists");
        }

        // Check if email already exists
        const existingEmail = await this.getUserByEmail(studentData.email);
        if (existingEmail) {
          throw new Error("Email already exists");
        }

        // Create user with role 'client' (students are clients) - same method as auth registration
        const hashedPassword = await hashPassword(studentData.password);
        console.log("Creating user account:", { username: studentData.username, email: studentData.email });
        
        const newUser = await this.createUser({
          username: studentData.username,
          email: studentData.email,
          password: hashedPassword,
          firstName: studentData.firstName,
          lastName: studentData.lastName,
          role: "client",
          phone: studentData.phone || null,
        });
        
        userId = newUser.id;
        console.log("User created successfully:", { userId, username: newUser.username });
      } else {
        console.log("Skipping user creation - no username/password provided");
      }

      // Map form fields to schema fields (handles both simple and Nepal student forms)
      const mappedData: any = {
        userId: userId,
        firstName: studentData.firstName,
        lastName: studentData.lastName,
        email: studentData.email,
        phone: studentData.phone || "",
        whatsappNumber: studentData.whatsappNumber || null,
        dateOfBirth: studentData.dateOfBirth || null,
        gender: studentData.gender || null,
        citizenship: studentData.citizenship || "Nepali",
        citizenshipNumber: studentData.citizenshipNumber || null,
        passportNumber: studentData.passportNumber || null,
        passportExpiry: studentData.passportExpiry || null,
        passportIssueDate: studentData.passportIssueDate || null,
        permanentAddress: studentData.permanentAddress || null,
        temporaryAddress: studentData.temporaryAddress || null,
        district: studentData.district || null,
        province: studentData.province || null,
        municipality: studentData.municipality || null,
        wardNumber: studentData.wardNumber || null,
        emergencyContact: studentData.emergencyContact || null,
        emergencyPhone: studentData.emergencyPhone || null,
        emergencyRelation: studentData.emergencyRelation || null,
        preferredCountries: studentData.preferredCountries || [],
        academicLevel: studentData.academicLevel || null,
        intakePreference: studentData.intakePreference || null,
        budgetRangeNPR: studentData.budgetRangeNPR || studentData.budget || null,
        budgetRangeUSD: studentData.budgetRangeUSD || null,
        englishProficiency: studentData.englishProficiency || null,
        ieltsScore: studentData.ieltsScore ? parseFloat(studentData.ieltsScore) : null,
        toeflScore: studentData.toeflScore ? parseFloat(studentData.toeflScore) : null,
        pteScore: studentData.pteScore ? parseFloat(studentData.pteScore) : null,
        workExperience: studentData.workExperience || null,
        fatherName: studentData.fatherName || null,
        motherName: studentData.motherName || null,
        fatherOccupation: studentData.fatherOccupation || null,
        motherOccupation: studentData.motherOccupation || null,
        familyIncome: studentData.familyIncome || null,
        maritalStatus: studentData.maritalStatus || null,
        leadSource: studentData.leadSource || null,
        referredBy: studentData.referredBy || null,
        highSchoolName: studentData.highSchoolName || null,
        currentStatus: studentData.currentStatus || "inquiry",
        notes: studentData.notes || studentData.previousEducation || null,
      };

      const [newStudent] = await db.insert(students).values(mappedData).returning();
      
      // Return both student and user if user was created
      if (userId) {
        const createdUser = await this.getUser(userId);
        return { ...newStudent, _createdUser: createdUser };
      }
      
      return newStudent;
    } catch (error) {
      console.error("Error creating student:", error);
      throw error;
    }
  }

  async updateStudent(id: string, updateData: any): Promise<any> {
    try {
      const [updated] = await db
        .update(students)
        .set({
          firstName: updateData.firstName,
          lastName: updateData.lastName,
          email: updateData.email,
          phone: updateData.phone,
          citizenship: updateData.citizenship,
          currentStatus: updateData.currentStatus,
          budgetRangeNPR: updateData.budgetRangeNPR,
          notes: updateData.notes,
          updatedAt: new Date(),
        })
        .where(eq(students.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error("Error updating student:", error);
      throw error;
    }
  }

  async getUniversities(): Promise<any[]> {
    try {
      return await db.select().from(universities);
    } catch (error) {
      console.error("Error fetching universities:", error);
      return [];
    }
  }

  async createUniversity(universityData: any): Promise<any> {
    try {
      const [newUniversity] = await db.insert(universities).values({
        ...universityData,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      }).returning();
      return newUniversity;
    } catch (error) {
      console.error("Error creating university:", error);
      throw error;
    }
  }

  async updateUniversity(id: string, updateData: any): Promise<any> {
    try {
      const [updated] = await db
        .update(universities)
        .set({
          name: updateData.name,
          country: updateData.country,
          city: updateData.city,
          ranking: updateData.ranking ?? null,
          website: updateData.website,
          commissionRate: updateData.commissionRate ?? null,
          contactEmail: updateData.contactEmail,
          description: updateData.description,
          updatedAt: new Date(),
        })
        .where(eq(universities.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error("Error updating university:", error);
      throw error;
    }
  }

  // Leads management methods
  async getLeads(): Promise<Lead[]> {
    try {
      return await db.select().from(leads).orderBy(desc(leads.createdAt));
    } catch (error) {
      console.error("Error fetching leads:", error);
      return [];
    }
  }

  async getLead(id: string): Promise<Lead | undefined> {
    try {
      const [lead] = await db.select().from(leads).where(eq(leads.id, id));
      return lead || undefined;
    } catch (error) {
      console.error("Error fetching lead:", error);
      return undefined;
    }
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    try {
      const [lead] = await db.insert(leads).values(insertLead).returning();
      return lead;
    } catch (error) {
      console.error("Error creating lead:", error);
      throw error;
    }
  }

  async updateLead(id: string, updateLead: Partial<InsertLead>): Promise<Lead> {
    try {
      const [lead] = await db.update(leads).set({
        ...updateLead,
        updatedAt: new Date()
      }).where(eq(leads.id, id)).returning();
      return lead;
    } catch (error) {
      console.error("Error updating lead:", error);
      throw error;
    }
  }

  async updateLeadStatus(id: string, status: string): Promise<Lead> {
    try {
      const [lead] = await db.update(leads).set({
        status: status as any,
        lastContactDate: new Date(),
        updatedAt: new Date()
      }).where(eq(leads.id, id)).returning();
      return lead;
    } catch (error) {
      console.error("Error updating lead status:", error);
      throw error;
    }
  }

  async convertLeadToStudent(leadId: string, options?: { generatePassword?: boolean, customPassword?: string }): Promise<{ lead: Lead; student: any; user?: any; credentials?: { username: string; password: string } }> {
    try {
      // Get lead data
      const lead = await this.getLead(leadId);
      if (!lead) throw new Error("Lead not found");

      // Generate username from email (before @) or name
      const generateUsername = async (email: string, firstName: string, lastName: string): Promise<string> => {
        const emailPrefix = email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        const nameBased = `${firstName.toLowerCase().replace(/[^a-z0-9]/g, '')}${lastName.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
        
        // Try email prefix first
        let username = emailPrefix;
        let counter = 1;
        
        // Check if username exists
        let existing = await this.getUserByUsername(username);
        if (!existing) return username;
        
        // Try name-based
        existing = await this.getUserByUsername(nameBased);
        if (!existing) return nameBased;
        
        // Add number suffix and keep trying
        while (true) {
          username = `${emailPrefix}${counter}`;
          existing = await this.getUserByUsername(username);
          if (!existing) return username;
          counter++;
        }
      };

      // Generate password if needed
      const generatePassword = (): string => {
        const length = 12;
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
        let password = "";
        for (let i = 0; i < length; i++) {
          password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        return password;
      };

      const username = await generateUsername(lead.email, lead.firstName, lead.lastName);
      const password = options?.customPassword || (options?.generatePassword !== false ? generatePassword() : null);

      // Create student from lead data with user credentials
      const studentData: any = {
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        phone: lead.phone,
        whatsappNumber: lead.whatsappNumber,
        dateOfBirth: lead.dateOfBirth,
        address: lead.address,
        district: lead.district,
        province: lead.province,
        citizenship: lead.citizenship || "Nepali",
        currentEducation: lead.currentEducation,
        gradePercentage: lead.gradePercentage,
        preferredCountries: lead.preferredCountries || [],
        careerPreferences: lead.careerGoals,
        budget: lead.budgetRange,
        currentStatus: "inquiry" as any,
        sourceOfInquiry: lead.source,
        assignedConsultantId: lead.assignedTo,
        parentName: "", // Default values for required fields
        emergencyPhone: lead.phone,
      };

      // Add user credentials if password is provided
      if (password) {
        studentData.username = username;
        studentData.password = password;
      }

      // Create student (this will also create the user if username/password are provided)
      console.log("Creating student with data:", { 
        email: studentData.email, 
        username: studentData.username, 
        hasPassword: !!studentData.password 
      });
      
      const studentResult = await this.createStudent(studentData);
      const student = studentResult._createdUser ? { ...studentResult } : studentResult;
      delete student._createdUser; // Remove internal property
      
      console.log("Student created:", student.id);

      // Get the created user - use the one from createStudent if available, otherwise lookup
      let user = null;
      if (password) {
        // First try to get user from createStudent result
        if (studentResult._createdUser) {
          user = studentResult._createdUser;
          console.log("User retrieved from createStudent result");
        } else {
          // Fallback: lookup by email or username
          user = await this.getUserByEmail(lead.email);
          if (!user) {
            user = await this.getUserByUsername(username);
          }
          console.log("User lookup result:", user ? "Found" : "Not found", { email: lead.email, username });
        }
      }

      // Update lead as converted with status "won"
      const updatedLead = await this.updateLead(leadId, {
        convertedToStudent: true,
        convertedStudentId: student.id,
        conversionDate: new Date(),
        status: "won"
      });
      console.log("Lead updated to won status:", updatedLead.id);

      const result: any = { lead: updatedLead, student };
      
      if (user && password) {
        result.user = user;
        result.credentials = { username, password };
        console.log("Returning credentials for user:", username);
      } else {
        console.warn("User not found or password not generated. User:", user ? "exists" : "missing", "Password:", password ? "exists" : "missing");
      }

      return result;
    } catch (error) {
      console.error("Error converting lead to student:", error);
      throw error;
    }
  }

  async getLeadActivities(leadId: string): Promise<LeadActivity[]> {
    try {
      return await db.select().from(leadActivities)
        .where(eq(leadActivities.leadId, leadId))
        .orderBy(desc(leadActivities.createdAt));
    } catch (error) {
      console.error("Error fetching lead activities:", error);
      return [];
    }
  }

  async createLeadActivity(insertActivity: InsertLeadActivity): Promise<LeadActivity> {
    try {
      const [activity] = await db.insert(leadActivities).values(insertActivity).returning();
      return activity;
    } catch (error) {
      console.error("Error creating lead activity:", error);
      throw error;
    }
  }

  async getLeadStats(): Promise<any> {
    try {
      // Get total leads
      const totalLeads = await db.select().from(leads);
      
      // Get qualified leads
      const qualifiedLeads = totalLeads.filter(lead => lead.isQualified || lead.status === 'qualified');
      
      // Get conversions
      const conversions = totalLeads.filter(lead => lead.convertedToStudent);
      
      // Get new leads this month
      const thisMonth = new Date();
      thisMonth.setDate(1);
      const newLeadsThisMonth = totalLeads.filter(lead => 
        new Date(lead.createdAt) >= thisMonth
      );

      // Get follow-ups due
      const today = new Date();
      const followUpsDue = totalLeads.filter(lead => 
        lead.nextFollowUpDate && new Date(lead.nextFollowUpDate) <= today && !lead.convertedToStudent
      );

      return {
        totalLeads: totalLeads.length,
        qualifiedLeads: qualifiedLeads.length,
        conversions: conversions.length,
        newLeadsThisMonth: newLeadsThisMonth.length,
        followUpsDue: followUpsDue.length,
        qualificationRate: totalLeads.length > 0 ? Math.round((qualifiedLeads.length / totalLeads.length) * 100) : 0,
        conversionRate: totalLeads.length > 0 ? Math.round((conversions.length / totalLeads.length) * 100) : 0,
      };
    } catch (error) {
      console.error("Error fetching lead stats:", error);
      return {
        totalLeads: 0,
        qualifiedLeads: 0,
        conversions: 0,
        newLeadsThisMonth: 0,
        followUpsDue: 0,
        qualificationRate: 0,
        conversionRate: 0,
      };
    }
  }

  // Demo request methods implementation
  async getDemoRequests(): Promise<DemoRequest[]> {
    try {
      return await db.select().from(demoRequests).orderBy(desc(demoRequests.createdAt));
    } catch (error) {
      console.error("Error fetching demo requests:", error);
      return [];
    }
  }

  async getDemoRequest(id: string): Promise<DemoRequest | undefined> {
    try {
      const [demoRequest] = await db.select().from(demoRequests).where(eq(demoRequests.id, id));
      return demoRequest || undefined;
    } catch (error) {
      console.error("Error fetching demo request:", error);
      return undefined;
    }
  }

  async createDemoRequest(insertDemoRequest: InsertDemoRequest): Promise<DemoRequest> {
    try {
      const [demoRequest] = await db.insert(demoRequests).values(insertDemoRequest).returning();
      return demoRequest;
    } catch (error) {
      console.error("Error creating demo request:", error);
      throw error;
    }
  }

  async updateDemoRequest(id: string, updateDemoRequest: Partial<InsertDemoRequest>): Promise<DemoRequest> {
    try {
      const [demoRequest] = await db.update(demoRequests)
        .set(updateDemoRequest)
        .where(eq(demoRequests.id, id))
        .returning();
      return demoRequest;
    } catch (error) {
      console.error("Error updating demo request:", error);
      throw error;
    }
  }

  async createCounselingSession(sessionData: InsertCounselingSession): Promise<any> {
    try {
      const [session] = await db.insert(counselingSessions).values(sessionData).returning();
      return session;
    } catch (error) {
      console.error("Error creating counseling session:", error);
      throw error;
    }
  }
}

export const storage = new DatabaseStorage();
