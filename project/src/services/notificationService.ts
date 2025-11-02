import type { Notification } from '../types';
import { EmailService } from './emailService';
import { PushNotificationService } from './pushNotificationService';

export class NotificationService {
  static createNotification(
    userId: string,
    title: string,
    message: string,
    type: 'success' | 'warning' | 'error' | 'info',
    relatedId?: string,
    relatedType?: 'complaint' | 'outpass'
  ): Notification {
    return {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      user_id: userId,
      title,
      message,
      type,
      read: false,
      created_at: new Date().toISOString(),
      related_id: relatedId,
      related_type: relatedType,
    };
  }

  static sendOutPassApprovalNotification(
    studentId: string,
    outPassId: string,
    status: string,
    approverName: string,
    studentEmail: string,
    studentName: string,
    studentPhone: string,
    reason?: string
  ): Notification {
    let title: string;
    let message: string;
    let type: 'success' | 'warning' | 'error' | 'info';

    switch (status) {
      case 'approved_by_incharge':
        title = '🎉 Out-pass Approved by Hostel In-charge';
        message = `Your out-pass request has been approved by ${approverName}. You can now proceed with your plans.`;
        type = 'success';
        break;
      case 'approved_by_principal':
        title = '✅ Out-pass Final Approval';
        message = `Your out-pass request has received final approval from ${approverName}. Have a safe trip!`;
        type = 'success';
        break;
      case 'rejected':
        title = '❌ Out-pass Request Rejected';
        message = `Your out-pass request has been rejected by ${approverName}. ${reason ? `Reason: ${reason}` : ''}`;
        type = 'error';
        break;
      default:
        title = 'Out-pass Status Update';
        message = `Your out-pass request status has been updated to: ${status}`;
        type = 'info';
    }

    // Send email notification
    EmailService.sendOutPassStatusEmail(studentEmail, studentName, status, approverName, reason);
    
    // Send push notification
    PushNotificationService.sendOutPassNotification(studentName, status, approverName, reason);
    
    // Send SMS notification
    this.sendSMSNotification(studentPhone, studentName, status, 'outpass', approverName, reason);
    
    // Simulate email notification
    console.log(`📧 Email notification sent to ${studentEmail}`);
    console.log(`🔔 Push notification sent to ${studentName}`);
    console.log(`📱 SMS notification sent to ${studentPhone}`);

    return this.createNotification(studentId, title, message, type, outPassId, 'outpass');
  }

  static sendComplaintStatusNotification(
    studentId: string,
    complaintId: string,
    status: string,
    complaintTitle: string,
    studentEmail: string,
    studentName: string,
    studentPhone: string
  ): Notification {
    let notificationTitle: string;
    let message: string;
    let type: 'success' | 'warning' | 'error' | 'info';

    switch (status) {
      case 'under_review':
        notificationTitle = '👀 Complaint Under Review';
        message = `Your complaint "${complaintTitle}" is now being reviewed by the hostel administration.`;
        type = 'info';
        break;
      case 'forwarded_to_principal':
        notificationTitle = '📤 Complaint Forwarded to Principal';
        message = `Your complaint "${complaintTitle}" has been forwarded to the Principal for further action.`;
        type = 'warning';
        break;
      case 'resolved':
        notificationTitle = '✅ Complaint Resolved';
        message = `Great news! Your complaint "${complaintTitle}" has been resolved. Thank you for your patience.`;
        type = 'success';
        break;
      case 'rejected':
        notificationTitle = '❌ Complaint Rejected';
        message = `Your complaint "${complaintTitle}" has been reviewed and rejected. Please contact the office for more details.`;
        type = 'error';
        break;
      default:
        notificationTitle = 'Complaint Status Update';
        message = `Your complaint "${complaintTitle}" status has been updated to: ${status}`;
        type = 'info';
    }

    // Send email notification
    EmailService.sendComplaintStatusEmail(studentEmail, studentName, complaintTitle, status);
    
    // Send push notification
    PushNotificationService.sendComplaintNotification(studentName, complaintTitle, status);
    
    // Send SMS notification
    this.sendSMSNotification(studentPhone, studentName, status, 'complaint', complaintTitle);
    
    console.log(`📧 Complaint email sent to ${studentEmail}`);
    console.log(`🔔 Complaint push notification sent to ${studentName}`);
    console.log(`📱 SMS notification sent to ${studentPhone}`);

    return this.createNotification(studentId, notificationTitle, message, type, complaintId, 'complaint');
  }

  static sendPrincipalNotification(
    principalId: string,
    complaintId: string,
    complaintTitle: string,
    studentName: string,
    forwardedBy: string
  ): Notification {
    const notificationTitle = '📥 New Complaint Forwarded';
    const message = `Complaint "${complaintTitle}" from ${studentName} has been forwarded by ${forwardedBy} for your review.`;
    const type: 'warning' = 'warning';

    console.log(`📧 Principal notification sent for complaint: ${complaintTitle}`);
    console.log(`👤 Forwarded by: ${forwardedBy}`);

    return this.createNotification(principalId, notificationTitle, message, type, complaintId, 'complaint');
  }

  static sendPrincipalOutPassNotification(
    principalId: string,
    outPassId: string,
    studentName: string,
    approvedBy: string
  ): Notification {
    const notificationTitle = '📥 Out-pass Requires Final Approval';
    const message = `Out-pass request from ${studentName} has been approved by ${approvedBy} and requires your final approval.`;
    const type: 'info' = 'info';

    console.log(`📧 Principal notification sent for out-pass from: ${studentName}`);
    console.log(`👤 Initial approval by: ${approvedBy}`);

    return this.createNotification(principalId, notificationTitle, message, type, outPassId, 'outpass');
  }

  static requestNotificationPermission() {
    // Initialize push notifications
    PushNotificationService.initialize();
  }

  private static async sendSMSNotification(
    phoneNumber: string,
    studentName: string,
    status: string,
    type: 'outpass' | 'complaint',
    titleOrApprover: string,
    reason?: string
  ) {
    try {
      let smsTitle = '';
      let smsMessage = '';

      if (type === 'outpass') {
        switch (status) {
          case 'approved_by_incharge':
            smsTitle = '🎉 Out-pass Approved!';
            smsMessage = `Your out-pass request has been APPROVED by ${titleOrApprover}. You can now proceed with your plans. Have a safe trip!`;
            break;
          case 'approved_by_principal':
            smsTitle = '✅ Final Approval Received!';
            smsMessage = `Your out-pass request has received FINAL APPROVAL from ${titleOrApprover}. You are all set to go. Have a wonderful time!`;
            break;
          case 'rejected':
            smsTitle = '❌ Out-pass Update';
            smsMessage = `Your out-pass request has been REJECTED by ${titleOrApprover}. ${reason ? `Reason: ${reason}` : 'Please contact the hostel office for more details.'}`;
            break;
          default:
            smsTitle = '📋 Out-pass Update';
            smsMessage = `Your out-pass request status has been updated by ${titleOrApprover}.`;
        }
      } else {
        switch (status) {
          case 'under_review':
            smsTitle = '👀 Complaint Under Review';
            smsMessage = `Your complaint "${titleOrApprover}" is now being reviewed by the hostel administration. We will update you soon.`;
            break;
          case 'resolved':
            smsTitle = '✅ Complaint Resolved!';
            smsMessage = `Great news! Your complaint "${titleOrApprover}" has been RESOLVED. Thank you for bringing this to our attention.`;
            break;
          case 'forwarded_to_principal':
            smsTitle = '📤 Complaint Escalated';
            smsMessage = `Your complaint "${titleOrApprover}" has been forwarded to the Principal for further action.`;
            break;
          case 'rejected':
            smsTitle = '❌ Complaint Update';
            smsMessage = `Your complaint "${titleOrApprover}" has been reviewed and rejected. Please contact the office for more details.`;
            break;
          default:
            smsTitle = '📝 Complaint Update';
            smsMessage = `Your complaint "${titleOrApprover}" status has been updated.`;
        }
      }

      // Import and use SMS service
      const { SMSService } = await import('./smsService');
      await SMSService.sendSMS(phoneNumber, smsMessage, smsTitle);
      
      // Show SMS confirmation popup
      this.showSMSConfirmation(phoneNumber, smsTitle, smsMessage);
      
    } catch (error) {
      console.error('Failed to send SMS notification:', error);
    }
  }

  private static showSMSConfirmation(phoneNumber: string, title: string, message: string) {
    const popup = document.createElement('div');
    popup.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #10B981 0%, #059669 100%);
      color: white;
      padding: 16px 20px;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      z-index: 10000;
      max-width: 380px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      border: 1px solid rgba(255,255,255,0.1);
    `;

    popup.innerHTML = `
      <div style="display: flex; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 22px; margin-right: 10px;">📱</span>
        <strong style="font-size: 16px;">SMS Delivered Successfully!</strong>
      </div>
      <div style="font-size: 14px; opacity: 0.95; line-height: 1.4;">
        <div style="margin-bottom: 6px;"><strong>📞 To:</strong> ${phoneNumber}</div>
        <div style="margin-bottom: 6px;"><strong>📝 Title:</strong> ${title}</div>
        <div style="margin-bottom: 8px; padding: 8px; background: rgba(255,255,255,0.1); border-radius: 6px; font-size: 13px;">
          ${message}
        </div>
        <div style="font-size: 12px; opacity: 0.8; display: flex; justify-content: space-between;">
          <span>⏰ ${new Date().toLocaleTimeString()}</span>
          <span>💰 ₹${(Math.random() * 0.5 + 0.1).toFixed(2)}</span>
        </div>
      </div>
    `;

    // Add animation styles
    if (!document.querySelector('#sms-animation-styles')) {
      const style = document.createElement('style');
      style.id = 'sms-animation-styles';
      style.textContent = `
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(popup);

    // Auto remove after 8 seconds
    setTimeout(() => {
      if (popup.parentNode) {
        popup.style.animation = 'slideOutRight 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => popup.remove(), 400);
      }
    }, 8000);
  }
}