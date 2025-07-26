import { emailService } from './emailService.js';

// Nepal SMS Gateway Services
interface NepalSMSGateway {
  sendSMS(to: string, message: string): Promise<boolean>;
  sendBulkSMS(recipients: string[], message: string): Promise<{ success: number; failed: number }>;
}

// MNotify SMS Gateway Implementation (Popular in Nepal)
class MNotifyService implements NepalSMSGateway {
  private apiKey: string;
  private senderId: string;

  constructor() {
    this.apiKey = process.env.MNOTIFY_API_KEY || 'demo_key';
    this.senderId = process.env.MNOTIFY_SENDER_ID || 'EduConsult';
  }

  async sendSMS(to: string, message: string): Promise<boolean> {
    try {
      // MNotify API integration for Nepal
      const payload = {
        key: this.apiKey,
        to: to.replace(/^\+977/, ''), // Nepal phone format
        msg: message,
        sender_id: this.senderId
      };

      console.log(`[MNotify] Sending SMS to ${to}: ${message.substring(0, 50)}...`);
      
      // In production, make actual API call to MNotify
      // const response = await fetch('https://api.mnotify.com/api/sms/quick', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // });
      
      // Simulate success for development
      return true;
    } catch (error) {
      console.error('MNotify SMS Error:', error);
      return false;
    }
  }

  async sendBulkSMS(recipients: string[], message: string): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const recipient of recipients) {
      const result = await this.sendSMS(recipient, message);
      if (result) success++;
      else failed++;
    }

    return { success, failed };
  }
}

// Sparrow SMS Gateway Implementation (Another popular Nepal SMS service)
class SparrowSMSService implements NepalSMSGateway {
  private token: string;
  private identity: string;

  constructor() {
    this.token = process.env.SPARROW_SMS_TOKEN || 'demo_token';
    this.identity = process.env.SPARROW_SMS_IDENTITY || 'EduConsult';
  }

  async sendSMS(to: string, message: string): Promise<boolean> {
    try {
      const payload = {
        token: this.token,
        from: this.identity,
        to: to.replace(/^\+977/, ''), // Nepal format
        text: message
      };

      console.log(`[Sparrow SMS] Sending to ${to}: ${message.substring(0, 50)}...`);
      
      // In production, make actual API call to Sparrow SMS
      // const response = await fetch('https://api.sparrowsms.com/v2/sms/', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // });
      
      // Simulate success for development
      return true;
    } catch (error) {
      console.error('Sparrow SMS Error:', error);
      return false;
    }
  }

  async sendBulkSMS(recipients: string[], message: string): Promise<{ success: number; failed: number }> {
    try {
      const payload = {
        token: this.token,
        from: this.identity,
        to: recipients.map(r => r.replace(/^\+977/, '')).join(','),
        text: message
      };

      console.log(`[Sparrow SMS] Bulk sending to ${recipients.length} recipients`);
      
      // In production, make actual bulk API call
      // const response = await fetch('https://api.sparrowsms.com/v2/sms/', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // });
      
      // Simulate success for development
      return { success: recipients.length, failed: 0 };
    } catch (error) {
      console.error('Sparrow SMS Bulk Error:', error);
      return { success: 0, failed: recipients.length };
    }
  }
}

// WhatsApp Integration Service
class WhatsAppService {
  private accessToken: string;
  private phoneNumberId: string;

  constructor() {
    this.accessToken = process.env.WHATSAPP_ACCESS_TOKEN || 'demo_token';
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || 'demo_id';
  }

  async sendMessage(to: string, message: string): Promise<boolean> {
    try {
      const payload = {
        messaging_product: 'whatsapp',
        to: to.replace(/^\+/, ''), // Remove + prefix
        type: 'text',
        text: { body: message }
      };

      console.log(`[WhatsApp] Sending to ${to}: ${message.substring(0, 50)}...`);
      
      // In production, make actual API call to WhatsApp Business API
      // const response = await fetch(`https://graph.facebook.com/v18.0/${this.phoneNumberId}/messages`, {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${this.accessToken}`,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify(payload)
      // });
      
      // Simulate success for development
      return true;
    } catch (error) {
      console.error('WhatsApp Error:', error);
      return false;
    }
  }

  async sendTemplate(to: string, templateName: string, parameters: string[]): Promise<boolean> {
    try {
      const payload = {
        messaging_product: 'whatsapp',
        to: to.replace(/^\+/, ''),
        type: 'template',
        template: {
          name: templateName,
          language: { code: 'en' },
          components: [
            {
              type: 'body',
              parameters: parameters.map(param => ({ type: 'text', text: param }))
            }
          ]
        }
      };

      console.log(`[WhatsApp] Sending template ${templateName} to ${to}`);
      
      // In production, make actual template API call
      return true;
    } catch (error) {
      console.error('WhatsApp Template Error:', error);
      return false;
    }
  }
}

// Main Communication Service
export class CommunicationService {
  private mnotify: MNotifyService;
  private sparrowSMS: SparrowSMSService;
  private whatsapp: WhatsAppService;

  constructor() {
    this.mnotify = new MNotifyService();
    this.sparrowSMS = new SparrowSMSService();
    this.whatsapp = new WhatsAppService();
  }

  // Send document reminder via multiple channels
  async sendDocumentReminder(student: any, documentName: string, daysLeft: number): Promise<void> {
    const message = `Dear ${student.first_name}, your ${documentName} is due in ${daysLeft} days. Please submit ASAP. - EduConsult Pro`;
    
    // Send via Email
    await emailService.sendDocumentReminder(
      student.email,
      `${student.first_name} ${student.last_name}`,
      documentName,
      daysLeft
    );

    // Send via SMS (using preferred gateway)
    if (student.phone) {
      await this.mnotify.sendSMS(student.phone, message);
    }

    // Send via WhatsApp if WhatsApp number available
    if (student.whatsapp_number) {
      await this.whatsapp.sendMessage(student.whatsapp_number, message);
    }
  }

  // Send visa approval notification
  async sendVisaApproval(student: any, country: string): Promise<void> {
    const message = `🎉 Congratulations ${student.first_name}! Your ${country} visa has been approved! Please contact us for next steps. - EduConsult Pro`;
    
    // Email notification
    await emailService.sendVisaApproval(
      student.email,
      `${student.first_name} ${student.last_name}`,
      country
    );

    // SMS notification
    if (student.phone) {
      await this.mnotify.sendSMS(student.phone, message);
    }

    // WhatsApp notification
    if (student.whatsapp_number) {
      await this.whatsapp.sendMessage(student.whatsapp_number, message);
    }
  }

  // Bulk communication for announcements
  async sendBulkAnnouncement(students: any[], subject: string, message: string): Promise<{ email: number; sms: number; whatsapp: number }> {
    const results = { email: 0, sms: 0, whatsapp: 0 };

    // Bulk Email
    for (const student of students) {
      const success = await emailService.sendEmail({
        to: student.email,
        subject: subject,
        text: message,
        html: `<div style="font-family: Arial, sans-serif;"><h3>${subject}</h3><p>${message}</p><p>Best regards,<br>EduConsult Pro Team</p></div>`
      });
      if (success) results.email++;
    }

    // Bulk SMS
    const phoneNumbers = students.filter(s => s.phone).map(s => s.phone);
    if (phoneNumbers.length > 0) {
      const smsResult = await this.sparrowSMS.sendBulkSMS(phoneNumbers, message);
      results.sms = smsResult.success;
    }

    // Bulk WhatsApp
    for (const student of students) {
      if (student.whatsapp_number) {
        const success = await this.whatsapp.sendMessage(student.whatsapp_number, message);
        if (success) results.whatsapp++;
      }
    }

    return results;
  }

  // Send application status update
  async sendStatusUpdate(student: any, oldStatus: string, newStatus: string): Promise<void> {
    const statusMessages: { [key: string]: string } = {
      'inquiry': 'We have received your inquiry and will contact you soon.',
      'counseling': 'Your counseling session has been scheduled.',
      'document_collection': 'Please prepare and submit your documents.',
      'university_application': 'Your university application is being processed.',
      'admission_offer': 'Congratulations! You have received an admission offer.',
      'visa_application': 'Your visa application has been submitted.',
      'visa_approved': 'Visa approved! Congratulations on this achievement.',
      'pre_departure': 'Please attend the pre-departure orientation.',
      'departed': 'Safe travels! We wish you success in your studies.'
    };

    const message = `Hi ${student.first_name}, your application status has been updated to: ${newStatus.replace('_', ' ').toUpperCase()}. ${statusMessages[newStatus] || ''} - EduConsult Pro`;

    // Send via all available channels
    await emailService.sendStatusUpdate(
      student.email,
      `${student.first_name} ${student.last_name}`,
      newStatus,
      statusMessages[newStatus] || 'Status updated successfully.'
    );

    if (student.phone) {
      await this.mnotify.sendSMS(student.phone, message);
    }

    if (student.whatsapp_number) {
      await this.whatsapp.sendMessage(student.whatsapp_number, message);
    }
  }

  // Team communication (internal chat)
  async sendTeamMessage(channel: string, message: string, sender: string): Promise<boolean> {
    try {
      // Use Slack integration if available
      if (process.env.SLACK_BOT_TOKEN && process.env.SLACK_CHANNEL_ID) {
        const { sendSlackMessage } = await import('@slack/web-api');
        
        // In production, implement actual Slack integration
        console.log(`[Slack Integration] ${sender} in #${channel}: ${message}`);
        
        // const result = await sendSlackMessage({
        //   channel: process.env.SLACK_CHANNEL_ID,
        //   text: `*${sender}* in #${channel}: ${message}`,
        //   username: 'EduConsult Bot'
        // });
        
        return true;
      } else {
        // Fallback to console logging
        console.log(`[Team Chat] ${sender} in #${channel}: ${message}`);
        return true;
      }
    } catch (error) {
      console.error('Team message error:', error);
      return false;
    }
  }

  // Get SMS balance from gateways
  async getSMSBalance(): Promise<{ mnotify: number; sparrow: number }> {
    // In production, fetch actual balance from APIs
    return {
      mnotify: 1250, // Simulated balance
      sparrow: 890   // Simulated balance
    };
  }
}

export const communicationService = new CommunicationService();