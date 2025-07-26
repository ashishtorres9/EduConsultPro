import { storage } from '../storage.js';
import { emailService } from './emailService.js';
import { aiService } from './aiService.js';

export class AutomationService {
  // Check for upcoming deadlines and send automated reminders
  async checkDocumentDeadlines(): Promise<void> {
    try {
      // Get all active students
      const students = await storage.getStudents();
      const currentDate = new Date();

      for (const student of students) {
        // Check for documents that need reminders
        const deadlines = await this.getStudentDeadlines(student);
        
        for (const deadline of deadlines) {
          const daysUntilDeadline = Math.ceil((deadline.date.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));
          
          // Send reminders at 7, 3, and 1 day intervals
          if ([7, 3, 1].includes(daysUntilDeadline)) {
            await emailService.sendDocumentReminder(
              student.email,
              `${student.first_name} ${student.last_name}`,
              deadline.documentName,
              daysUntilDeadline
            );
            
            console.log(`Reminder sent to ${student.email} for ${deadline.documentName} (${daysUntilDeadline} days left)`);
          }
        }
      }
    } catch (error) {
      console.error('Error checking document deadlines:', error);
    }
  }

  // Predict and alert about potential delays
  async runDelayPrediction(): Promise<void> {
    try {
      const students = await storage.getStudents();
      
      for (const student of students) {
        // Skip students who have already completed their applications
        if (student.current_status === 'visa_approved' || student.current_status === 'departed') {
          continue;
        }

        const deadlines = await this.getStudentDeadlines(student);
        const prediction = await aiService.predictDelays(student, deadlines);
        
        if (prediction.riskLevel === 'high') {
          const alertMessage = `Your application may face delays. ${prediction.recommendations.join(' ')}`;
          
          await emailService.sendUrgentAlert(
            student.email,
            `${student.first_name} ${student.last_name}`,
            alertMessage
          );
          
          console.log(`Delay alert sent to ${student.email} - Risk Level: ${prediction.riskLevel}`);
        }
      }
    } catch (error) {
      console.error('Error running delay prediction:', error);
    }
  }

  // Process visa approval notifications
  async checkVisaApprovals(): Promise<void> {
    try {
      const students = await storage.getStudents();
      
      for (const student of students) {
        // Check if visa status recently changed to approved
        if (student.current_status === 'visa_approved' && !student.approval_notified) {
          const primaryCountry = Array.isArray(student.preferred_countries) 
            ? student.preferred_countries[0] 
            : student.preferred_countries;
            
          await emailService.sendVisaApproval(
            student.email,
            `${student.first_name} ${student.last_name}`,
            primaryCountry
          );
          
          // Mark as notified to avoid duplicate emails
          // Note: In production, you'd update a flag in the database
          console.log(`Visa approval notification sent to ${student.email} for ${primaryCountry}`);
        }
      }
    } catch (error) {
      console.error('Error checking visa approvals:', error);
    }
  }

  // Get student deadlines based on their current status and preferred countries
  private async getStudentDeadlines(student: any): Promise<{ documentName: string, date: Date, country: string }[]> {
    const deadlines = [];
    const currentDate = new Date();
    
    // Define typical deadlines based on academic calendar
    const academicDeadlines = {
      'Japan': {
        'April Intake': new Date(currentDate.getFullYear(), 11, 15), // December 15
        'October Intake': new Date(currentDate.getFullYear(), 4, 31)  // May 31
      },
      'Korea': {
        'March Intake': new Date(currentDate.getFullYear() - 1, 9, 30), // October 30
        'September Intake': new Date(currentDate.getFullYear(), 3, 30)   // April 30
      },
      'Canada': {
        'September Intake': new Date(currentDate.getFullYear(), 0, 15),  // January 15
        'January Intake': new Date(currentDate.getFullYear() - 1, 8, 15), // September 15
        'May Intake': new Date(currentDate.getFullYear(), 1, 15)         // February 15
      },
      'Australia': {
        'February Intake': new Date(currentDate.getFullYear() - 1, 9, 31), // October 31
        'July Intake': new Date(currentDate.getFullYear(), 2, 31)          // March 31
      }
    };

    // Status-based document deadlines
    const statusDeadlines = {
      'inquiry': [
        { name: 'IELTS/TOEFL Score', daysFromNow: 30 },
        { name: 'Academic Transcripts', daysFromNow: 45 }
      ],
      'counseling': [
        { name: 'Statement of Purpose', daysFromNow: 21 },
        { name: 'Recommendation Letters', daysFromNow: 28 }
      ],
      'document_collection': [
        { name: 'Financial Documents', daysFromNow: 14 },
        { name: 'Passport Copy', daysFromNow: 7 }
      ],
      'university_application': [
        { name: 'Application Form Submission', daysFromNow: 10 },
        { name: 'Application Fee Payment', daysFromNow: 5 }
      ]
    };

    // Add status-based deadlines
    const currentStatusDeadlines = statusDeadlines[student.current_status as keyof typeof statusDeadlines] || [];
    for (const deadline of currentStatusDeadlines) {
      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + deadline.daysFromNow);
      
      deadlines.push({
        documentName: deadline.name,
        date: deadlineDate,
        country: 'General'
      });
    }

    // Add country-specific academic deadlines
    const preferredCountries = Array.isArray(student.preferred_countries) 
      ? student.preferred_countries 
      : [student.preferred_countries];

    for (const country of preferredCountries) {
      const countryDeadlines = academicDeadlines[country as keyof typeof academicDeadlines];
      if (countryDeadlines) {
        for (const [intake, date] of Object.entries(countryDeadlines)) {
          if ((date as Date) > currentDate) {
            deadlines.push({
              documentName: `${country} ${intake} Application`,
              date: date as Date,
              country
            });
          }
        }
      }
    }

    return deadlines;
  }

  // Start automated processes (to be called periodically)
  async runDailyAutomation(): Promise<void> {
    console.log('Starting daily automation processes...');
    
    await this.checkDocumentDeadlines();
    await this.runDelayPrediction();
    await this.checkVisaApprovals();
    
    console.log('Daily automation processes completed');
  }

  // Emergency notification system
  async sendEmergencyNotification(studentId: string, message: string): Promise<boolean> {
    try {
      const students = await storage.getStudents();
      const student = students.find(s => s.id === studentId);
      
      if (!student) {
        console.error(`Student with ID ${studentId} not found`);
        return false;
      }

      return await emailService.sendUrgentAlert(
        student.email,
        `${student.first_name} ${student.last_name}`,
        message
      );
    } catch (error) {
      console.error('Error sending emergency notification:', error);
      return false;
    }
  }
}

export const automationService = new AutomationService();