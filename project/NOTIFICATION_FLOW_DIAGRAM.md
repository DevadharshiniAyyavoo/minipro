# Real-Time Notification Flow Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         HOSTEL MANAGEMENT SYSTEM                    │
│                      Real-Time Notification System                  │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   STUDENT    │         │   IN-CHARGE  │         │   PRINCIPAL  │
└──────┬───────┘         └──────┬───────┘         └──────┬───────┘
       │                        │                        │
       │                        │                        │
       │ 1. Submit Complaint    │                        │
       ├────────────────────────>                        │
       │                        │                        │
       │                        │ 2. Review              │
       │                        │                        │
       │                        │ 3. Forward to Principal│
       │                        ├────────────────────────>│
       │                        │                        │
       │                        │                        │ 4. Notification
       │                        │                        │    (Real-time)
       │                        │                        │    🔔
       │                        │                        │
       │                        │                        │ 5. Review & Resolve
       │                        │                        │
       │                        │                        │
       │ 6. Notification        │                        │
       │    (Resolution)        │                        │
       │<────────────────────────────────────────────────┤
       │                        │                        │
       │                        │                        │
       │                        │                        │
       │ 1. Submit Out-Pass     │                        │
       ├────────────────────────>                        │
       │                        │                        │
       │                        │ 2. Approve             │
       │                        │                        │
       │                        │ 3. Send to Principal   │
       │                        ├────────────────────────>│
       │                        │                        │
       │                        │                        │ 4. Notification
       │                        │                        │    (Real-time)
       │                        │                        │    🔔
       │                        │                        │
       │                        │                        │ 5. Final Approval
       │                        │                        │
       │                        │                        │
       │ 6. Final Notification  │                        │
       │<────────────────────────────────────────────────┤
       │                        │                        │
       │                        │                        │
```

## Notification Types

### 🔵 Info Notifications
- Complaint under review
- Out-pass requires final approval

### 🟡 Warning Notifications
- Complaint forwarded to Principal
- New complaint forwarded (for Principal)

### 🟢 Success Notifications
- Complaint resolved
- Out-pass approved

### 🔴 Error Notifications
- Complaint rejected
- Out-pass rejected

## Real-Time Update Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        ACTION TRIGGERED                         │
│              (In-Charge forwards/approves item)                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   UPDATE GLOBAL STATE                           │
│  - Update complaint/out-pass status                            │
│  - Update timestamp                                            │
│  - Update stats                                                │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                  CREATE NOTIFICATIONS                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ 1. Student Notification                                   │  │
│  │    - Status update                                        │  │
│  │    - SMS to phone                                         │  │
│  │    - Email notification                                   │  │
│  │    - Push notification                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ 2. Principal Notification (NEW!)                          │  │
│  │    - Item requires attention                              │  │
│  │    - Who forwarded/approved                               │  │
│  │    - Timestamp                                            │  │
│  │    - Direct link to item                                  │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                  DISPLAY NOTIFICATIONS                          │
│  - Notification bell shows unread count                         │
│  - Notification center displays all notifications               │
│  - Dashboard stats update automatically                         │
│  - Real-time without page refresh                              │
└─────────────────────────────────────────────────────────────────┘
```

## Component Interaction

```
┌──────────────────────────────────────────────────────────────────┐
│                           App.tsx                                │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Global State Management                                  │   │
│  │ - globalComplaints                                       │   │
│  │ - globalOutPasses                                        │   │
│  │ - globalNotifications                                     │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Status Update Handlers                                   │   │
│  │ - handleUpdateComplaintStatus()                          │   │
│  │   └─> Send student notification                          │   │
│  │   └─> Send principal notification (if forwarded)         │   │
│  │                                                           │   │
│  │ - handleUpdateOutPassStatus()                            │   │
│  │   └─> Send student notification                          │   │
│  │   └─> Send principal notification (if approved)          │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                    NotificationService.ts                        │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Notification Methods                                     │   │
│  │ - sendComplaintStatusNotification()                      │   │
│  │ - sendOutPassApprovalNotification()                      │   │
│  │ - sendPrincipalNotification() [NEW]                      │   │
│  │ - sendPrincipalOutPassNotification() [NEW]               │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Notification Channels                                    │   │
│  │ - Email notifications                                    │   │
│  │ - SMS notifications                                      │   │
│  │ - Push notifications                                     │   │
│  │ - In-app notifications                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                      Layout.tsx                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ NotificationCenter Component                             │   │
│  │ - Display notification bell with badge                   │   │
│  │ - Show notification dropdown                             │   │
│  │ - Mark as read functionality                             │   │
│  │ - Delete notification                                    │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

## User Journey: Complaint Forwarding

```
┌─────────────────────────────────────────────────────────────────┐
│  STEP 1: Student Submits Complaint                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Student fills complaint form                             │  │
│  │ Clicks "Submit"                                          │  │
│  │ Status: "submitted"                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 2: In-Charge Reviews                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ In-Charge sees complaint in "Manage Complaints"          │  │
│  │ Reviews details                                           │  │
│  │ Status: "under_review"                                    │  │
│  │ Student receives: "Complaint Under Review" notification  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 3: In-Charge Forwards to Principal                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ In-Charge clicks "Forward" button                        │  │
│  │ Status: "forwarded_to_principal"                         │  │
│  │                                                           │  │
│  │ 🔔 REAL-TIME NOTIFICATION TRIGGERED                      │  │
│  │    ┌──────────────────────────────────────────────┐     │  │
│  │    │ Student receives:                             │     │  │
│  │    │ "Complaint Forwarded to Principal"            │     │  │
│  │    └──────────────────────────────────────────────┘     │  │
│  │    ┌──────────────────────────────────────────────┐     │  │
│  │    │ Principal receives:                           │     │  │
│  │    │ "New Complaint Forwarded"                     │     │  │
│  │    │ - Complaint title                             │     │  │
│  │    │ - Student name                                │     │  │
│  │    │ - Forwarded by In-Charge                      │     │  │
│  │    └──────────────────────────────────────────────┘     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 4: Principal Reviews                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Principal sees notification bell with red badge          │  │
│  │ Opens notification center                                │  │
│  │ Clicks on forwarded complaint notification               │  │
│  │ Reviews complaint details                                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 5: Principal Resolves                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Principal clicks "Resolve" button                        │  │
│  │ Status: "resolved"                                        │  │
│  │                                                           │  │
│  │ 🔔 REAL-TIME NOTIFICATION TRIGGERED                      │  │
│  │    ┌──────────────────────────────────────────────┐     │  │
│  │    │ Student receives:                             │     │  │
│  │    │ "Complaint Resolved"                          │     │  │
│  │    │ - SMS sent to phone                           │     │  │
│  │    │ - Email sent                                  │     │  │
│  │    │ - Push notification                           │     │  │
│  │    └──────────────────────────────────────────────┘     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Benefits of Real-Time System

```
┌─────────────────────────────────────────────────────────────────┐
│                    IMMEDIATE UPDATES                            │
│  ✓ No page refresh needed                                       │
│  ✓ Instant notification delivery                                │
│  ✓ Real-time status changes                                     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                 IMPROVED EFFICIENCY                             │
│  ✓ Faster decision making                                       │
│  ✓ Reduced response time                                        │
│  ✓ Better workflow management                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│               TRANSPARENT COMMUNICATION                         │
│  ✓ All parties informed immediately                             │
│  ✓ Clear audit trail                                            │
│  ✓ Better accountability                                        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│              ENHANCED USER EXPERIENCE                           │
│  ✓ Students can track requests in real-time                     │
│  ✓ Administrators stay informed                                 │
│  ✓ Reduced confusion and delays                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Technical Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend                                │
│  - React 18                                                     │
│  - TypeScript                                                   │
│  - Tailwind CSS                                                 │
│  - Lucide Icons                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      State Management                           │
│  - React Hooks (useState, useEffect)                            │
│  - Global state for notifications                               │
│  - Real-time updates via state changes                          │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     Notification Services                       │
│  - NotificationService (in-app notifications)                   │
│  - EmailService (email notifications)                           │
│  - SMSService (SMS notifications)                               │
│  - PushNotificationService (push notifications)                 │
└─────────────────────────────────────────────────────────────────┘
```

---

**Created**: December 2024  
**Version**: 1.0.0  
**Purpose**: Visual documentation of real-time notification system


