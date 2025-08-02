import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, uuid, decimal, pgEnum, date, real } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", ["admin", "consultant", "client"]);
export const projectStatusEnum = pgEnum("project_status", ["not_started", "in_progress", "review", "completed", "on_hold"]);
export const taskStatusEnum = pgEnum("task_status", ["not_started", "in_progress", "completed"]);
export const taskPriorityEnum = pgEnum("task_priority", ["low", "medium", "high"]);
export const studentStatusEnum = pgEnum("student_status", ["inquiry", "counseling", "choose_country_course", "document_collection", "university_application", "admission_offer", "visa_application", "visa_approved", "pre_departure_training", "student_departs", "alumni_network"]);
export const applicationStatusEnum = pgEnum("application_status", ["draft", "submitted", "under_review", "approved", "rejected", "waitlisted"]);
export const visaStatusEnum = pgEnum("visa_status", ["preparing", "submitted", "under_review", "approved", "rejected", "interview_scheduled"]);
export const documentTypeEnum = pgEnum("document_type", ["passport", "ielts", "toefl", "transcript", "sop", "financial_proof", "citizenship", "photo", "cv", "recommendation"]);
export const courseLevelEnum = pgEnum("course_level", ["bachelor", "master", "phd", "diploma", "certificate"]);
export const paymentStatusEnum = pgEnum("payment_status", ["pending", "paid", "overdue", "cancelled"]);
export const paymentTypeEnum = pgEnum("payment_type", ["consultation", "application", "visa", "commission", "tuition"]);
export const leadStatusEnum = pgEnum("lead_status", ["new", "contacted", "qualified", "proposal_sent", "negotiating", "won", "lost", "nurturing"]);
export const leadSourceEnum = pgEnum("lead_source", ["website", "facebook", "instagram", "google_ads", "education_fair", "referral", "walk_in", "phone_call", "email", "whatsapp"]);
export const leadPriorityEnum = pgEnum("lead_priority", ["low", "medium", "high", "urgent"]);
export const demoTypeEnum = pgEnum("demo_type", ["online", "onsite", "trial"]);

// Users table - Enhanced for Nepal education consultancy
export const users: any = pgTable("users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  role: userRoleEnum("role").notNull().default("consultant"),
  phone: text("phone"),
  citizenship: text("citizenship"),
  passportNumber: text("passport_number"),
  dateOfBirth: date("date_of_birth"),
  profilePhoto: text("profile_photo"),
  previousEducation: text("previous_education"),
  careerPreferences: text("career_preferences").array(),
  budget: integer("budget"),
  preferredCountries: text("preferred_countries").array(),
  currentStatus: studentStatusEnum("current_status").default("inquiry"),
  nextFollowUpDate: date("next_follow_up_date"),
  lastContactDate: date("last_contact_date"),
  sourceOfInquiry: text("source_of_inquiry"),
  expectedDeparture: date("expected_departure"),
  assignedConsultantId: uuid("assigned_consultant_id").references(() => users.id),
  emergencyContact: text("emergency_contact"),
  parentName: text("parent_name"),
  branchOffice: text("branch_office"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Clients table
export const clients = pgTable("clients", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  company: text("company").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  address: text("address"),
  userId: uuid("user_id").references(() => users.id), // For client users
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Projects table
export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  clientId: uuid("client_id").references(() => clients.id).notNull(),
  status: projectStatusEnum("status").notNull().default("not_started"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  estimatedHours: integer("estimated_hours"),
  actualHours: integer("actual_hours").default(0),
  budget: decimal("budget", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Project team members
export const projectTeamMembers = pgTable("project_team_members", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: uuid("project_id").references(() => projects.id).notNull(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  hourlyRate: decimal("hourly_rate", { precision: 8, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tasks table
export const tasks = pgTable("tasks", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  projectId: uuid("project_id").references(() => projects.id).notNull(),
  assignedTo: uuid("assigned_to").references(() => users.id),
  status: taskStatusEnum("status").notNull().default("not_started"),
  priority: taskPriorityEnum("priority").notNull().default("medium"),
  estimatedHours: integer("estimated_hours"),
  actualHours: integer("actual_hours").default(0),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Time entries table
export const timeEntries = pgTable("time_entries", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => users.id).notNull(),
  projectId: uuid("project_id").references(() => projects.id).notNull(),
  taskId: uuid("task_id").references(() => tasks.id),
  description: text("description"),
  hours: decimal("hours", { precision: 5, scale: 2 }).notNull(),
  startTime: timestamp("start_time"),
  endTime: timestamp("end_time"),
  date: timestamp("date").notNull(),
  billable: boolean("billable").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Reports table
export const reports = pgTable("reports", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  projectId: uuid("project_id").references(() => projects.id),
  createdBy: uuid("created_by").references(() => users.id).notNull(),
  content: text("content"), // JSON or HTML content
  filePath: text("file_path"), // PDF file path
  version: integer("version").default(1),
  isPublished: boolean("is_published").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Knowledge base articles
export const knowledgeArticles = pgTable("knowledge_articles", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  summary: text("summary"),
  tags: text("tags").array(), // Array of tags
  authorId: uuid("author_id").references(() => users.id).notNull(),
  isPublished: boolean("is_published").default(false),
  filePath: text("file_path"), // For uploaded documents
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(), // task_assigned, report_ready, etc.
  relatedId: uuid("related_id"), // ID of related entity
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Comments table
export const comments: any = pgTable("comments", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  entityType: text("entity_type").notNull(), // task, report, project
  entityId: uuid("entity_id").notNull(),
  parentId: uuid("parent_id").references(() => comments.id), // For threaded comments
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Demo Requests table - For B2B marketing lead generation
export const demoRequests = pgTable("demo_requests", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationType: text("organization_type").notNull().default("consultancy"), // consultancy or agent
  organizationName: text("organization_name").notNull(),
  contactPerson: text("contact_person").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  currentStudents: text("current_students"),
  destinationCountries: text("destination_countries").array(),
  features: text("features").array(),
  studentPortal: boolean("student_portal").default(false),
  requirements: text("requirements"),
  preferredDemo: demoTypeEnum("preferred_demo").default("online"),
  status: leadStatusEnum("status").default("new"),
  followUpDate: date("follow_up_date"),
  assignedTo: uuid("assigned_to").references(() => users.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Relations
export const usersRelations: any = relations(users, ({ many }) => ({
  clientProfile: many(clients),
  projectTeamMembers: many(projectTeamMembers),
  assignedTasks: many(tasks),
  timeEntries: many(timeEntries),
  createdReports: many(reports),
  knowledgeArticles: many(knowledgeArticles),
  notifications: many(notifications),
  comments: many(comments),
}));

export const clientsRelations = relations(clients, ({ one, many }) => ({
  user: one(users, { fields: [clients.userId], references: [users.id] }),
  projects: many(projects),
}));

export const projectsRelations = relations(projects, ({ one, many }) => ({
  client: one(clients, { fields: [projects.clientId], references: [clients.id] }),
  teamMembers: many(projectTeamMembers),
  tasks: many(tasks),
  timeEntries: many(timeEntries),
  reports: many(reports),
}));

export const projectTeamMembersRelations = relations(projectTeamMembers, ({ one }) => ({
  project: one(projects, { fields: [projectTeamMembers.projectId], references: [projects.id] }),
  user: one(users, { fields: [projectTeamMembers.userId], references: [users.id] }),
}));

export const tasksRelations = relations(tasks, ({ one, many }) => ({
  project: one(projects, { fields: [tasks.projectId], references: [projects.id] }),
  assignedUser: one(users, { fields: [tasks.assignedTo], references: [users.id] }),
  timeEntries: many(timeEntries),
  comments: many(comments),
}));

export const timeEntriesRelations = relations(timeEntries, ({ one }) => ({
  user: one(users, { fields: [timeEntries.userId], references: [users.id] }),
  project: one(projects, { fields: [timeEntries.projectId], references: [projects.id] }),
  task: one(tasks, { fields: [timeEntries.taskId], references: [tasks.id] }),
}));

export const reportsRelations = relations(reports, ({ one, many }) => ({
  project: one(projects, { fields: [reports.projectId], references: [projects.id] }),
  creator: one(users, { fields: [reports.createdBy], references: [users.id] }),
  comments: many(comments),
}));

export const knowledgeArticlesRelations = relations(knowledgeArticles, ({ one }) => ({
  author: one(users, { fields: [knowledgeArticles.authorId], references: [users.id] }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, { fields: [notifications.userId], references: [users.id] }),
}));

export const commentsRelations: any = relations(comments, ({ one, many }) => ({
  author: one(users, { fields: [comments.authorId], references: [users.id] }),
  parent: one(comments, { fields: [comments.parentId], references: [comments.id] }),
  replies: many(comments, { relationName: "parent_child" }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertClientSchema = createInsertSchema(clients).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTimeEntrySchema = createInsertSchema(timeEntries).omit({
  id: true,
  createdAt: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertKnowledgeArticleSchema = createInsertSchema(knowledgeArticles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
});

export const insertCommentSchema = createInsertSchema(comments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDemoRequestSchema = createInsertSchema(demoRequests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Client = typeof clients.$inferSelect;
export type InsertClient = z.infer<typeof insertClientSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type TimeEntry = typeof timeEntries.$inferSelect;
export type InsertTimeEntry = z.infer<typeof insertTimeEntrySchema>;
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type KnowledgeArticle = typeof knowledgeArticles.$inferSelect;
export type InsertKnowledgeArticle = z.infer<typeof insertKnowledgeArticleSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Comment = typeof comments.$inferSelect;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type DemoRequest = typeof demoRequests.$inferSelect;
export type InsertDemoRequest = z.infer<typeof insertDemoRequestSchema>;

// Education-specific tables for Nepal consultancy features

// Students table - Nepal-specific student information
export const students = pgTable("students", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => users.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").unique().notNull(),
  phone: text("phone").notNull(),
  whatsappNumber: text("whatsapp_number"),
  dateOfBirth: date("date_of_birth"),
  gender: text("gender"), // Male, Female, Other
  citizenship: text("citizenship").default("Nepali"),
  citizenshipNumber: text("citizenship_number"),
  passportNumber: text("passport_number"),
  passportExpiry: date("passport_expiry"),
  passportIssueDate: date("passport_issue_date"),
  permanentAddress: text("permanent_address"),
  temporaryAddress: text("temporary_address"),
  district: text("district"), // Nepal districts
  province: text("province"), // Nepal provinces
  municipality: text("municipality"),
  wardNumber: text("ward_number"),
  emergencyContact: text("emergency_contact"),
  emergencyPhone: text("emergency_phone"),
  emergencyRelation: text("emergency_relation"),
  photo: text("photo"),
  currentStatus: studentStatusEnum("current_status").default("inquiry"),
  preferredCountries: text("preferred_countries").array(), // Japan, Korea, Canada, Australia, etc.
  academicLevel: text("academic_level"), // SEE, +2, Bachelor, Master
  intakePreference: text("intake_preference"), // Spring, Fall, Summer
  budgetRangeNPR: text("budget_range_npr"), // Budget in NPR
  budgetRangeUSD: text("budget_range_usd"), // Budget in USD
  ieltsScore: real("ielts_score"),
  toeflScore: real("toefl_score"),
  pteScore: real("pte_score"),
  englishProficiency: text("english_proficiency"),
  workExperience: text("work_experience"),
  fatherName: text("father_name"),
  motherName: text("mother_name"),
  fatherOccupation: text("father_occupation"),
  motherOccupation: text("mother_occupation"),
  familyIncome: text("family_income"),
  maritalStatus: text("marital_status"),
  assignedConsultantId: uuid("assigned_consultant_id").references(() => users.id),
  leadSource: text("lead_source"), // Facebook, Walk-in, Referral, Website, Instagram
  referredBy: text("referred_by"),
  nextFollowUpDate: date("next_follow_up_date"),
  lastContactDate: date("last_contact_date"),
  expectedDeparture: date("expected_departure"),
  notes: text("notes"),
  highSchoolName: text("high_school_name"),
  highSchoolBoard: text("high_school_board"), // NEB, CBSE, etc.
  highSchoolGrade: text("high_school_grade"),
  highSchoolYear: text("high_school_year"),
  bachelorsUniversity: text("bachelors_university"),
  bachelorsProgram: text("bachelors_program"),
  bachelorsGPA: text("bachelors_gpa"),
  bachelorsYear: text("bachelors_year"),
  mastersUniversity: text("masters_university"),
  mastersProgram: text("masters_program"),
  mastersGPA: text("masters_gpa"),
  mastersYear: text("masters_year"),
  hasGaps: boolean("has_gaps").default(false),
  gapYearReason: text("gap_year_reason"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Universities table - Partner universities database for Nepal students
export const universities = pgTable("universities", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  country: text("country").notNull(),
  city: text("city"),
  state: text("state"),
  establishedYear: integer("established_year"),
  type: text("type"), // public, private, government
  ranking: integer("ranking"),
  worldRanking: integer("world_ranking"),
  tuitionFeeRange: text("tuition_fee_range"),
  livingCostRange: text("living_cost_range"),
  applicationDeadlines: text("application_deadlines"),
  intakes: text("intakes").array(), // Spring, Fall, Summer, Winter
  website: text("website"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  commissionRate: real("commission_rate"), // percentage
  commissionStructure: text("commission_structure"), // per student, percentage, etc.
  isPartner: boolean("is_partner").default(false),
  partnerSince: date("partner_since"),
  minimumGPA: text("minimum_gpa"),
  minimumIELTS: text("minimum_ielts"),
  minimumTOEFL: text("minimum_toefl"),
  minimumPTE: text("minimum_pte"),
  englishRequirements: text("english_requirements"),
  scholarshipsAvailable: boolean("scholarships_available").default(false),
  scholarshipDetails: text("scholarship_details"),
  campusSize: text("campus_size"),
  studentPopulation: integer("student_population"),
  internationalStudents: integer("international_students"),
  nepaliStudents: integer("nepali_students"), // Number of Nepali students
  accommodationOptions: text("accommodation_options").array(),
  nearestAirport: text("nearest_airport"),
  weatherInfo: text("weather_info"),
  safetyRating: text("safety_rating"),
  costOfLiving: text("cost_of_living"),
  workPermissions: text("work_permissions"), // Part-time work allowed
  postStudyWork: text("post_study_work"), // Post-graduation work permit
  popularPrograms: text("popular_programs").array(),
  notes: text("notes"),
  logoUrl: text("logo_url"),
  brochureUrl: text("brochure_url"),
  virtualTourUrl: text("virtual_tour_url"),
  description: text("description"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Courses table - Enhanced with Nepal-specific information
export const courses = pgTable("courses", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  universityId: uuid("university_id").references(() => universities.id).notNull(),
  name: text("name").notNull(),
  level: courseLevelEnum("level").notNull(),
  duration: text("duration"), // 1 year, 2 years, etc.
  tuitionFee: integer("tuition_fee"),
  currency: text("currency").default("USD"),
  tuitionFeeNPR: integer("tuition_fee_npr"), // Converted to NPR for local reference
  applicationFee: integer("application_fee"),
  intakeDates: text("intake_dates").array(),
  requirements: text("requirements").array(),
  englishRequirement: text("english_requirement"), // IELTS 6.0, TOEFL 80, etc.
  academicRequirement: text("academic_requirement"), // 65% in Bachelor's, etc.
  workExperienceRequired: boolean("work_experience_required").default(false),
  description: text("description"),
  careerProspects: text("career_prospects"),
  averageSalary: text("average_salary"),
  jobMarketDemand: text("job_market_demand"), // High, Medium, Low
  practicalTraining: boolean("practical_training").default(false), // Internship/Co-op included
  researchOpportunities: boolean("research_opportunities").default(false),
  isPopularWithNepalis: boolean("is_popular_with_nepalis").default(false),
  nepaliStudentSuccess: text("nepali_student_success"), // Success stories
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// University applications
export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  universityId: uuid("university_id").references(() => universities.id).notNull(),
  courseId: uuid("course_id").references(() => courses.id).notNull(),
  status: applicationStatusEnum("status").default("draft"),
  applicationDate: date("application_date"),
  decisionDate: date("decision_date"),
  intake: text("intake"),
  notes: text("notes"),
  applicationFee: integer("application_fee"),
  consultantId: uuid("consultant_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Document management
export const documents = pgTable("documents", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  type: documentTypeEnum("type").notNull(),
  fileName: text("file_name").notNull(),
  filePath: text("file_path").notNull(),
  fileSize: integer("file_size"),
  mimeType: text("mime_type"),
  expiryDate: date("expiry_date"),
  verified: boolean("verified").default(false),
  verifiedBy: uuid("verified_by").references(() => users.id),
  verifiedAt: timestamp("verified_at"),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

// Counseling sessions
export const counselingSessions = pgTable("counseling_sessions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  consultantId: uuid("consultant_id").references(() => users.id).notNull(),
  sessionDate: timestamp("session_date").notNull(),
  duration: integer("duration"), // in minutes
  notes: text("notes"),
  followUpDate: date("follow_up_date"),
  sessionType: text("session_type", { enum: ["initial", "follow_up", "document_review", "interview_prep"] }).default("initial"),
  location: text("location"),
  recording: text("recording"), // file path for voice recordings
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Visa applications
export const visaApplications = pgTable("visa_applications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  country: text("country").notNull(),
  visaType: text("visa_type").notNull(),
  status: visaStatusEnum("status").default("preparing"),
  applicationDate: date("application_date"),
  interviewDate: date("interview_date"),
  decisionDate: date("decision_date"),
  embassy: text("embassy"),
  visaNumber: text("visa_number"),
  expiryDate: date("expiry_date"),
  notes: text("notes"),
  applicationFee: integer("application_fee"),
  consultantId: uuid("consultant_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Payment management
export const payments = pgTable("payments", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  amount: integer("amount").notNull(),
  currency: text("currency").default("NPR"),
  type: paymentTypeEnum("type").notNull(),
  status: paymentStatusEnum("status").default("pending"),
  dueDate: date("due_date"),
  paidDate: date("paid_date"),
  paymentMethod: text("payment_method"),
  receiptNumber: text("receipt_number"),
  notes: text("notes"),
  consultantId: uuid("consultant_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Follow-up reminders
export const followUps = pgTable("follow_ups", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  consultantId: uuid("consultant_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  dueDate: timestamp("due_date").notNull(),
  completed: boolean("completed").default(false),
  completedAt: timestamp("completed_at"),
  reminderType: text("reminder_type", { enum: ["call", "email", "sms", "meeting"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Communication logs
export const communications = pgTable("communications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: uuid("student_id").references(() => students.id).notNull(),
  consultantId: uuid("consultant_id").references(() => users.id).notNull(),
  type: text("type", { enum: ["email", "sms", "call", "whatsapp", "in_person"] }).notNull(),
  subject: text("subject"),
  content: text("content"),
  direction: text("direction", { enum: ["inbound", "outbound"] }).notNull(),
  status: text("status", { enum: ["sent", "delivered", "read", "failed"] }).default("sent"),
  sentAt: timestamp("sent_at").defaultNow().notNull(),
});

// Leads Management - Nepal Education Consultancy leads tracking
export const leads = pgTable("leads", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  whatsappNumber: text("whatsapp_number"),
  dateOfBirth: date("date_of_birth"),
  address: text("address"),
  district: text("district"), // Nepal districts
  province: text("province"), // Nepal provinces
  citizenship: text("citizenship"),
  
  // Educational background
  currentEducation: text("current_education"), // +2, Bachelor's, Master's
  educationLevel: text("education_level"),
  currentInstitution: text("current_institution"),
  graduationYear: text("graduation_year"),
  gradePercentage: text("grade_percentage"),
  
  // Interest & preferences
  preferredCountries: text("preferred_countries").array(),
  preferredCourses: text("preferred_courses").array(),
  preferredIntake: text("preferred_intake"),
  budgetRange: text("budget_range"),
  careerGoals: text("career_goals"),
  
  // Lead management
  status: leadStatusEnum("status").default("new"),
  source: leadSourceEnum("source").notNull(),
  priority: leadPriorityEnum("priority").default("medium"),
  assignedTo: uuid("assigned_to").references(() => users.id),
  
  // Engagement tracking
  firstContactDate: timestamp("first_contact_date").defaultNow(),
  lastContactDate: timestamp("last_contact_date"),
  nextFollowUpDate: timestamp("next_follow_up_date"),
  contactAttempts: integer("contact_attempts").default(0),
  
  // Qualification
  isQualified: boolean("is_qualified").default(false),
  qualificationNotes: text("qualification_notes"),
  estimatedValue: integer("estimated_value"), // Potential revenue in NPR
  expectedCloseDate: date("expected_close_date"),
  
  // Conversion tracking
  convertedToStudent: boolean("converted_to_student").default(false),
  convertedStudentId: uuid("converted_student_id").references(() => students.id),
  conversionDate: timestamp("conversion_date"),
  
  // Notes and additional info
  notes: text("notes"),
  tags: text("tags").array(),
  referredBy: text("referred_by"),
  
  // System fields
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Lead activities tracking
export const leadActivities = pgTable("lead_activities", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  leadId: uuid("lead_id").references(() => leads.id).notNull(),
  activityType: text("activity_type").notNull(), // call, email, meeting, whatsapp, sms
  subject: text("subject"),
  description: text("description"),
  contactMethod: text("contact_method"),
  outcome: text("outcome"),
  nextAction: text("next_action"),
  userId: uuid("user_id").references(() => users.id).notNull(),
  scheduledDate: timestamp("scheduled_date"),
  completedDate: timestamp("completed_date"),
  duration: integer("duration"), // in minutes
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations for education tables
export const studentsRelations = relations(students, ({ one, many }) => ({
  user: one(users, { fields: [students.userId], references: [users.id] }),
  assignedConsultant: one(users, { fields: [students.assignedConsultantId], references: [users.id] }),
  applications: many(applications),
  documents: many(documents),
  counselingSessions: many(counselingSessions),
  visaApplications: many(visaApplications),
  payments: many(payments),
  followUps: many(followUps),
  communications: many(communications),
}));

export const universitiesRelations = relations(universities, ({ many }) => ({
  courses: many(courses),
  applications: many(applications),
}));

export const coursesRelations = relations(courses, ({ one, many }) => ({
  university: one(universities, { fields: [courses.universityId], references: [universities.id] }),
  applications: many(applications),
}));

export const applicationsRelations = relations(applications, ({ one }) => ({
  student: one(students, { fields: [applications.studentId], references: [students.id] }),
  university: one(universities, { fields: [applications.universityId], references: [universities.id] }),
  course: one(courses, { fields: [applications.courseId], references: [courses.id] }),
  consultant: one(users, { fields: [applications.consultantId], references: [users.id] }),
}));

export const documentsRelations = relations(documents, ({ one }) => ({
  student: one(students, { fields: [documents.studentId], references: [students.id] }),
  verifiedBy: one(users, { fields: [documents.verifiedBy], references: [users.id] }),
}));

export const counselingSessionsRelations = relations(counselingSessions, ({ one }) => ({
  student: one(students, { fields: [counselingSessions.studentId], references: [students.id] }),
  consultant: one(users, { fields: [counselingSessions.consultantId], references: [users.id] }),
}));

export const visaApplicationsRelations = relations(visaApplications, ({ one }) => ({
  student: one(students, { fields: [visaApplications.studentId], references: [students.id] }),
  consultant: one(users, { fields: [visaApplications.consultantId], references: [users.id] }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  student: one(students, { fields: [payments.studentId], references: [students.id] }),
  consultant: one(users, { fields: [payments.consultantId], references: [users.id] }),
}));

export const followUpsRelations = relations(followUps, ({ one }) => ({
  student: one(students, { fields: [followUps.studentId], references: [students.id] }),
  consultant: one(users, { fields: [followUps.consultantId], references: [users.id] }),
}));

export const communicationsRelations = relations(communications, ({ one }) => ({
  student: one(students, { fields: [communications.studentId], references: [students.id] }),
  consultant: one(users, { fields: [communications.consultantId], references: [users.id] }),
}));

export const leadsRelations = relations(leads, ({ one, many }) => ({
  assignedTo: one(users, { fields: [leads.assignedTo], references: [users.id] }),
  convertedStudent: one(students, { fields: [leads.convertedStudentId], references: [students.id] }),
  activities: many(leadActivities),
}));

export const leadActivitiesRelations = relations(leadActivities, ({ one }) => ({
  lead: one(leads, { fields: [leadActivities.leadId], references: [leads.id] }),
  user: one(users, { fields: [leadActivities.userId], references: [users.id] }),
}));

// Insert schemas for education tables
export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUniversitySchema = createInsertSchema(universities).omit({
  id: true,
  createdAt: true,
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  uploadedAt: true,
});

export const insertCounselingSessionSchema = createInsertSchema(counselingSessions).omit({
  id: true,
  createdAt: true,
});

export const insertVisaApplicationSchema = createInsertSchema(visaApplications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export const insertFollowUpSchema = createInsertSchema(followUps).omit({
  id: true,
  createdAt: true,
});

export const insertCommunicationSchema = createInsertSchema(communications).omit({
  id: true,
  sentAt: true,
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLeadActivitySchema = createInsertSchema(leadActivities).omit({
  id: true,
  createdAt: true,
});

// Education types
export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type University = typeof universities.$inferSelect;
export type InsertUniversity = z.infer<typeof insertUniversitySchema>;
export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Application = typeof applications.$inferSelect;
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Document = typeof documents.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type CounselingSession = typeof counselingSessions.$inferSelect;
export type InsertCounselingSession = z.infer<typeof insertCounselingSessionSchema>;
export type VisaApplication = typeof visaApplications.$inferSelect;
export type InsertVisaApplication = z.infer<typeof insertVisaApplicationSchema>;
export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type FollowUp = typeof followUps.$inferSelect;
export type InsertFollowUp = z.infer<typeof insertFollowUpSchema>;
export type Communication = typeof communications.$inferSelect;
export type InsertCommunication = z.infer<typeof insertCommunicationSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type LeadActivity = typeof leadActivities.$inferSelect;
export type InsertLeadActivity = z.infer<typeof insertLeadActivitySchema>;
