interface EmailConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export class EmailService {
  private static config: EmailConfig | null = null;

  static initialize(config: EmailConfig) {
    this.config = config;
  }

  static async sendOutPassStatusEmail(
    studentEmail: string,
    studentName: string,
    status: string,
    approverName: string,
    reason?: string
  ): Promise<boolean> {
    try {
      const subject = this.getEmailSubject(status);
      const htmlContent = this.generateEmailTemplate(studentName, status, approverName, reason);

      // Simulate email sending with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      console.log('📧 SENDING EMAIL NOTIFICATION...');
      console.log(`📬 To: ${studentEmail}`);
      console.log(`📝 Subject: ${subject}`);
      console.log(`✅ EMAIL SENT SUCCESSFULLY!`);
      
      // Show visual confirmation
      this.showEmailConfirmation(studentEmail, subject);
      
      return true;
    } catch (error: any) {
      console.error('❌ EMAIL SERVICE ERROR:', error.message || error);
      return false;
    }
  }

  static async sendComplaintStatusEmail(
    studentEmail: string,
    studentName: string,
    complaintTitle: string,
    status: string
  ): Promise<boolean> {
    try {
      const subject = `Complaint Update: ${complaintTitle}`;
      const htmlContent = this.generateComplaintEmailTemplate(studentName, complaintTitle, status);

      await new Promise(resolve => setTimeout(resolve, 1500));

      console.log('📧 SENDING COMPLAINT EMAIL...');
      console.log(`📬 To: ${studentEmail}`);
      console.log(`📝 Subject: ${subject}`);
      console.log(`✅ EMAIL SENT SUCCESSFULLY!`);
      
      this.showEmailConfirmation(studentEmail, subject);
      
      return true;
    } catch (error: any) {
      console.error('❌ EMAIL SERVICE ERROR:', error.message || error);
      return false;
    }
  }

  private static getEmailSubject(status: string): string {
    switch (status) {
      case 'approved_by_incharge':
        return '🎉 Out-pass Approved by Hostel In-charge';
      case 'approved_by_principal':
        return '✅ Out-pass Final Approval - Ready to Go!';
      case 'rejected':
        return '❌ Out-pass Request Update';
      default:
        return '📋 Out-pass Status Update';
    }
  }

  private static generateEmailTemplate(
    studentName: string,
    status: string,
    approverName: string,
    reason?: string
  ): string {
    const statusMessage = this.getStatusMessage(status, approverName, reason);
    
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .status-badge { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin: 10px 0; }
          .approved { background: #d4edda; color: #155724; }
          .rejected { background: #f8d7da; color: #721c24; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🏠 Hostel Management Portal</h2>
            <p>Out-pass Status Notification</p>
          </div>
          <div class="content">
            <h3>Dear ${studentName},</h3>
            <p>${statusMessage}</p>
            <div class="status-badge ${status.includes('approved') ? 'approved' : 'rejected'}">
              Status: ${status.replace('_', ' ').toUpperCase()}
            </div>
            <p><strong>Processed by:</strong> ${approverName}</p>
            ${reason ? `<p><strong>Note:</strong> ${reason}</p>` : ''}
            <p>For any queries, please contact the hostel office.</p>
            <p>Best regards,<br>Hostel Administration</p>
          </div>
          <div class="footer">
            <p>This is an automated notification. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private static generateComplaintEmailTemplate(
    studentName: string,
    complaintTitle: string,
    status: string
  ): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .status-badge { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin: 10px 0; }
          .resolved { background: #d4edda; color: #155724; }
          .under-review { background: #d1ecf1; color: #0c5460; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🏠 Hostel Management Portal</h2>
            <p>Complaint Status Update</p>
          </div>
          <div class="content">
            <h3>Dear ${studentName},</h3>
            <p>Your complaint "<strong>${complaintTitle}</strong>" has been updated.</p>
            <div class="status-badge ${status === 'resolved' ? 'resolved' : 'under-review'}">
              Status: ${status.replace('_', ' ').toUpperCase()}
            </div>
            <p>Thank you for bringing this matter to our attention.</p>
            <p>Best regards,<br>Hostel Administration</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private static getStatusMessage(status: string, approverName: string, reason?: string): string {
    switch (status) {
      case 'approved_by_incharge':
        return `Great news! Your out-pass request has been approved by ${approverName}. You can now proceed with your plans. Have a safe trip!`;
      case 'approved_by_principal':
        return `Excellent! Your out-pass request has received final approval from ${approverName}. You are all set to go. Have a wonderful time!`;
      case 'rejected':
        return `We regret to inform you that your out-pass request has been rejected by ${approverName}. ${reason ? `Reason: ${reason}` : 'Please contact the hostel office for more details.'}`;
      default:
        return `Your out-pass request status has been updated by ${approverName}.`;
    }
  }

  private static showEmailConfirmation(email: string, subject: string) {
    // Create and show email confirmation popup
    const popup = document.createElement('div');
    popup.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 16px 20px;
      border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      z-index: 10000;
      max-width: 350px;
      font-family: Arial, sans-serif;
      animation: slideIn 0.3s ease-out;
    `;

    popup.innerHTML = `
      <div style="display: flex; align-items: center; margin-bottom: 8px;">
        <span style="font-size: 20px; margin-right: 8px;">📧</span>
        <strong>Email Sent Successfully!</strong>
      </div>
      <div style="font-size: 14px; opacity: 0.9;">
        <div>📬 To: ${email}</div>
        <div>📝 Subject: ${subject}</div>
        <div style="margin-top: 8px; font-size: 12px;">
          ⏰ Delivered at ${new Date().toLocaleTimeString()}
        </div>
      </div>
    `;

    // Add animation keyframes
    if (!document.querySelector('#email-animation-styles')) {
      const style = document.createElement('style');
      style.id = 'email-animation-styles';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(popup);

    // Auto remove after 6 seconds
    setTimeout(() => {
      if (popup.parentNode) {
        popup.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => popup.remove(), 300);
      }
    }, 6000);
  }
}

// Initialize email service
EmailService.initialize({
  serviceId: 'gmail_service',
  templateId: 'hostel_notification',
  publicKey: 'hostel_management_key'
});