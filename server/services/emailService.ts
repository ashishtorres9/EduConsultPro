import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from?: string;
  subject: string;
  text?: string;
  html?: string;
}

export class EmailService {
  private readonly fromEmail = 'noreply@educonsult.np'; // Configure your verified sender

  async sendEmail(params: EmailParams): Promise<boolean> {
    try {
      await mailService.send({
        to: params.to,
        from: params.from || this.fromEmail,
        subject: params.subject,
        text: params.text,
        html: params.html,
      });
      return true;
    } catch (error) {
      console.error('SendGrid email error:', error);
      return false;
    }
  }

  // Document deadline reminder
  async sendDocumentReminder(studentEmail: string, studentName: string, documentName: string, daysLeft: number): Promise<boolean> {
    const subject = `📋 Document Reminder: ${documentName} Due in ${daysLeft} Days`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #059669;">EduConsult Pro - Document Reminder</h2>
        
        <p>Dear ${studentName},</p>
        
        <p>This is a friendly reminder that your <strong>${documentName}</strong> is due in <strong>${daysLeft} days</strong>.</p>
        
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">⏰ Important Deadline Alert</h3>
          <p style="margin-bottom: 0;">Please ensure you submit your ${documentName} before the deadline to avoid any delays in your application process.</p>
        </div>
        
        <p><strong>Need help with your documents?</strong><br>
        Contact our counseling team at <a href="mailto:support@educonsult.np">support@educonsult.np</a> or call +977-1-XXXXXXX</p>
        
        <p>Best regards,<br>
        EduConsult Pro Team</p>
        
        <hr style="border: 1px solid #e5e7eb; margin-top: 30px;">
        <p style="font-size: 12px; color: #6b7280;">
          This is an automated reminder from EduConsult Pro - Nepal Education Consultancy Management System
        </p>
      </div>
    `;

    return await this.sendEmail({
      to: studentEmail,
      from: this.fromEmail,
      subject,
      html
    });
  }

  // Demo request notification for sales team
  async sendDemoRequestNotification(demoRequest: any): Promise<boolean> {
    const salesEmail = 'sales@educonsult.np'; // Configure your sales team email
    const subject = `🎯 New Demo Request from ${demoRequest.organizationName}`;
    
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">EduConsult Pro - New Demo Request</h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb;">
          <h3 style="color: #1e40af; margin-top: 0;">📋 Demo Request Details</h3>
          
          <p><strong>Organization:</strong> ${demoRequest.organizationName}</p>
          <p><strong>Type:</strong> ${demoRequest.organizationType === 'consultancy' ? 'Education Consultancy' : 'Consultant/Agent'}</p>
          <p><strong>Contact Person:</strong> ${demoRequest.contactPerson}</p>
          <p><strong>Email:</strong> ${demoRequest.email}</p>
          <p><strong>Phone:</strong> ${demoRequest.phone}</p>
          <p><strong>Location:</strong> ${demoRequest.location}</p>
          <p><strong>Current Students/Month:</strong> ${demoRequest.currentStudents || 'Not specified'}</p>
        </div>
        
        ${demoRequest.destinationCountries?.length ? `
        <div style="background-color: #f0f9ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="color: #0369a1; margin-top: 0;">🌍 Target Countries</h4>
          <p>${demoRequest.destinationCountries.join(', ')}</p>
        </div>
        ` : ''}
        
        ${demoRequest.features?.length ? `
        <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="color: #166534; margin-top: 0;">⭐ Features of Interest</h4>
          <ul style="margin-bottom: 0;">
            ${demoRequest.features.map((feature: string) => `<li>${feature}</li>`).join('')}
          </ul>
        </div>
        ` : ''}
        
        <div style="background-color: ${demoRequest.studentPortal ? '#fef3c7' : '#f3f4f6'}; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="color: ${demoRequest.studentPortal ? '#d97706' : '#374151'}; margin-top: 0;">👥 Student Portal</h4>
          <p style="margin-bottom: 0;">${demoRequest.studentPortal ? '✅ Interested in Student Portal feature' : '❌ Not interested in Student Portal'}</p>
        </div>
        
        <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="color: #475569; margin-top: 0;">🎯 Demo Preference</h4>
          <p style="margin-bottom: 0;"><strong>${demoRequest.preferredDemo === 'online' ? '💻 Online Demo (Zoom/Teams)' : demoRequest.preferredDemo === 'onsite' ? '🏢 On-site Demo (Kathmandu)' : '🎮 Free Trial Access (30 days)'}</strong></p>
        </div>
        
        ${demoRequest.requirements ? `
        <div style="background-color: #fffbeb; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="color: #d97706; margin-top: 0;">💡 Specific Requirements</h4>
          <p style="margin-bottom: 0;">${demoRequest.requirements}</p>
        </div>
        ` : ''}
        
        <div style="background-color: #ef4444; color: white; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
          <h3 style="margin: 0;">⚡ Action Required</h3>
          <p style="margin: 10px 0 0 0;">Contact this prospect within 24 hours for best conversion rates!</p>
        </div>
        
        <p><strong>Next Steps:</strong></p>
        <ol>
          <li>Call ${demoRequest.contactPerson} at ${demoRequest.phone}</li>
          <li>Schedule ${demoRequest.preferredDemo} demo session</li>
          <li>Prepare customized demo focusing on selected features</li>
          <li>Follow up within 24-48 hours of demo</li>
        </ol>
        
        <hr style="border: 1px solid #e5e7eb; margin-top: 30px;">
        <p style="font-size: 12px; color: #6b7280;">
          Demo request submitted at: ${new Date(demoRequest.createdAt).toLocaleString()}<br>
          EduConsult Pro - B2B Lead Generation System
        </p>
      </div>
    `;

    return await this.sendEmail({
      to: salesEmail,
      from: this.fromEmail,
      subject,
      html
    });
  }

  // Visa approval congratulations
  async sendVisaApproval(studentEmail: string, studentName: string, country: string): Promise<boolean> {
    const subject = `🎉 Congratulations! Your ${country} Visa is Approved`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #059669;">🎉 Visa Approval - EduConsult Pro</h2>
        
        <p>Dear ${studentName},</p>
        
        <div style="background-color: #d1fae5; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
          <h3 style="color: #065f46; margin-top: 0;">Congratulations! Your ${country} visa is approved! 🎓</h3>
          <p style="color: #047857; margin-bottom: 0;">Your dream of studying in ${country} is now one step closer to reality.</p>
        </div>
        
        <h3 style="color: #374151;">Next Steps:</h3>
        <ul style="color: #4b5563;">
          <li>Collect your passport with visa from the embassy/consulate</li>
          <li>Book your flight tickets</li>
          <li>Arrange accommodation in ${country}</li>
          <li>Attend our pre-departure orientation session</li>
          <li>Purchase travel and health insurance</li>
        </ul>
        
        <p><strong>Pre-departure Support:</strong><br>
        Our team will contact you within 24 hours to schedule your pre-departure briefing and assist with final preparations.</p>
        
        <p>We are incredibly proud of your achievement and wish you all the best for your studies in ${country}!</p>
        
        <p>Best regards,<br>
        EduConsult Pro Team</p>
        
        <hr style="border: 1px solid #e5e7eb; margin-top: 30px;">
        <p style="font-size: 12px; color: #6b7280;">
          EduConsult Pro - Nepal's Premier Education Consultancy
        </p>
      </div>
    `;

    return await this.sendEmail({
      to: studentEmail,
      from: this.fromEmail,
      subject,
      html
    });
  }

  // General application status update
  async sendStatusUpdate(studentEmail: string, studentName: string, newStatus: string, message: string): Promise<boolean> {
    const subject = `📈 Application Status Update - ${newStatus}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #059669;">EduConsult Pro - Status Update</h2>
        
        <p>Dear ${studentName},</p>
        
        <p>Your application status has been updated to: <strong>${newStatus}</strong></p>
        
        <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0;">${message}</p>
        </div>
        
        <p>If you have any questions about this update, please don't hesitate to contact your assigned counselor.</p>
        
        <p>Best regards,<br>
        EduConsult Pro Team</p>
        
        <hr style="border: 1px solid #e5e7eb; margin-top: 30px;">
        <p style="font-size: 12px; color: #6b7280;">
          This is an automated notification from EduConsult Pro
        </p>
      </div>
    `;

    return await this.sendEmail({
      to: studentEmail,
      from: this.fromEmail,
      subject,
      html
    });
  }

  // SMS-style notification for urgent alerts
  async sendUrgentAlert(studentEmail: string, studentName: string, alertMessage: string): Promise<boolean> {
    const subject = `🚨 Urgent: Action Required`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">🚨 Urgent Alert - EduConsult Pro</h2>
        
        <p>Dear ${studentName},</p>
        
        <div style="background-color: #fef2f2; padding: 20px; border-radius: 8px; border-left: 4px solid #dc2626;">
          <h3 style="color: #991b1b; margin-top: 0;">Immediate Action Required</h3>
          <p style="color: #7f1d1d; margin-bottom: 0;">${alertMessage}</p>
        </div>
        
        <p><strong>Please contact us immediately:</strong><br>
        📞 Call: +977-1-XXXXXXX<br>
        📧 Email: urgent@educonsult.np<br>
        💬 WhatsApp: +977-98XXXXXXXX</p>
        
        <p>Best regards,<br>
        EduConsult Pro Team</p>
      </div>
    `;

    return await this.sendEmail({
      to: studentEmail,
      from: this.fromEmail,
      subject,
      html
    });
  }
}

export const emailService = new EmailService();