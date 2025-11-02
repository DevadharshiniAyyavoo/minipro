export class PushNotificationService {
  private static isSupported = this.checkSupport();
  private static registration: ServiceWorkerRegistration | null = null;

  private static checkSupport(): boolean {
    // Check if we're in a browser environment
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return false;
    }

    // Check if Service Workers are available and functional
    if (!('serviceWorker' in navigator)) {
      return false;
    }

    // Check if PushManager is available
    if (!('PushManager' in window)) {
      return false;
    }

    // Check if serviceWorker.register is actually callable
    if (typeof navigator.serviceWorker.register !== 'function') {
      return false;
    }

    // Additional check for StackBlitz/WebContainer environments
    if (window.location.hostname.includes('stackblitz') || 
        window.location.hostname.includes('webcontainer')) {
      console.log('Push notifications disabled in StackBlitz/WebContainer environment');
      return false;
    }

    return true;
  }

  static async initialize(): Promise<boolean> {
    if (!this.isSupported) {
      console.log('Push notifications not supported in this environment');
      return false;
    }

    try {
      // Register service worker
      this.registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered successfully');
      
      // Request notification permission
      const permission = await this.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.error('Failed to initialize push notifications:', error);
      return false;
    }
  }

  static async requestPermission(): Promise<NotificationPermission> {
    if (!('Notification' in window)) {
      return 'denied';
    }

    if (Notification.permission === 'default') {
      return await Notification.requestPermission();
    }

    return Notification.permission;
  }

  static async sendOutPassNotification(
    studentName: string,
    status: string,
    approverName: string,
    reason?: string
  ): Promise<boolean> {
    try {
      const permission = await this.requestPermission();
      if (permission !== 'granted') {
        console.log('Push notification permission denied');
        return false;
      }

      const title = this.getNotificationTitle(status);
      const body = this.getNotificationBody(status, approverName, reason);
      const icon = '/vite.svg';

      // Show browser notification
      const notification = new Notification(title, {
        body,
        icon,
        badge: icon,
        tag: 'outpass-update',
        requireInteraction: true,
        actions: [
          {
            action: 'view',
            title: 'View Details'
          }
        ]
      });

      // Auto close after 10 seconds
      setTimeout(() => notification.close(), 10000);

      // Show visual confirmation
      this.showPushConfirmation(title, body);

      console.log('🔔 PUSH NOTIFICATION SENT!');
      console.log(`📱 Title: ${title}`);
      console.log(`📝 Message: ${body}`);

      return true;
    } catch (error) {
      console.error('Failed to send push notification:', error);
      return false;
    }
  }

  static async sendComplaintNotification(
    studentName: string,
    complaintTitle: string,
    status: string
  ): Promise<boolean> {
    try {
      const permission = await this.requestPermission();
      if (permission !== 'granted') return false;

      const title = `Complaint Update: ${status.replace('_', ' ').toUpperCase()}`;
      const body = `Your complaint "${complaintTitle}" has been ${status.replace('_', ' ')}.`;

      const notification = new Notification(title, {
        body,
        icon: '/vite.svg',
        badge: '/vite.svg',
        tag: 'complaint-update',
        requireInteraction: true
      });

      setTimeout(() => notification.close(), 10000);
      this.showPushConfirmation(title, body);

      return true;
    } catch (error) {
      console.error('Failed to send complaint notification:', error);
      return false;
    }
  }

  private static getNotificationTitle(status: string): string {
    switch (status) {
      case 'approved_by_incharge':
        return '🎉 Out-pass Approved!';
      case 'approved_by_principal':
        return '✅ Final Approval Received!';
      case 'rejected':
        return '❌ Out-pass Update';
      default:
        return '📋 Out-pass Status Update';
    }
  }

  private static getNotificationBody(status: string, approverName: string, reason?: string): string {
    switch (status) {
      case 'approved_by_incharge':
        return `Your out-pass has been approved by ${approverName}. You can proceed with your plans!`;
      case 'approved_by_principal':
        return `Final approval received from ${approverName}. Have a safe trip!`;
      case 'rejected':
        return `Your out-pass was rejected by ${approverName}. ${reason ? `Reason: ${reason}` : 'Contact office for details.'}`;
      default:
        return `Your out-pass status was updated by ${approverName}.`;
    }
  }

  private static showPushConfirmation(title: string, body: string) {
    const popup = document.createElement('div');
    popup.style.cssText = `
      position: fixed;
      top: 20px;
      left: 20px;
      background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
      color: white;
      padding: 16px 20px;
      border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      z-index: 10000;
      max-width: 350px;
      font-family: Arial, sans-serif;
      animation: slideInLeft 0.3s ease-out;
    `;

    popup.innerHTML = `
      <div style="display: flex; align-items: center; margin-bottom: 8px;">
        <span style="font-size: 20px; margin-right: 8px;">🔔</span>
        <strong>Push Notification Sent!</strong>
      </div>
      <div style="font-size: 14px; opacity: 0.9;">
        <div><strong>${title}</strong></div>
        <div style="margin-top: 4px;">${body}</div>
        <div style="margin-top: 8px; font-size: 12px;">
          ⏰ Sent at ${new Date().toLocaleTimeString()}
        </div>
      </div>
    `;

    // Add animation
    if (!document.querySelector('#push-animation-styles')) {
      const style = document.createElement('style');
      style.id = 'push-animation-styles';
      style.textContent = `
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(popup);

    setTimeout(() => {
      if (popup.parentNode) {
        popup.style.animation = 'slideInLeft 0.3s ease-out reverse';
        setTimeout(() => popup.remove(), 300);
      }
    }, 5000);
  }
}

// Initialize on load
if (typeof window !== 'undefined') {
  PushNotificationService.initialize();
}