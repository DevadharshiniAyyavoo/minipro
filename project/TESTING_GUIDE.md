# Testing Guide: Real-Time Notification System

## Quick Start Testing

### Prerequisites
- Application running (`npm run dev`)
- Three browser tabs or windows open
- Demo credentials ready

---

## Test Credentials

### Student Account
```
Email: student@demo.com
Password: password
```

### Hostel In-Charge Account
```
Email: incharge@demo.com
Password: password
```

### Principal Account
```
Email: principal@demo.com
Password: password
```

---

## Test Scenario 1: Complaint Forwarding

### Objective
Test that when In-Charge forwards a complaint, the Principal receives an immediate notification.

### Steps

#### Step 1: Setup
1. Open **Tab 1**: Login as **Student** (`student@demo.com`)
2. Open **Tab 2**: Login as **In-Charge** (`incharge@demo.com`)
3. Open **Tab 3**: Login as **Principal** (`principal@demo.com`)

#### Step 2: Submit Complaint (Tab 1 - Student)
1. Navigate to "New Complaint"
2. Fill in the form:
   - Title: "Test Complaint - WiFi Issue"
   - Description: "Testing real-time notifications"
   - Category: "Internet"
   - Priority: "High"
3. Click "Submit Complaint"
4. ✅ **Expected**: Success message appears

#### Step 3: Review Complaint (Tab 2 - In-Charge)
1. Navigate to "Manage Complaints"
2. Find the complaint "Test Complaint - WiFi Issue"
3. ✅ **Expected**: Complaint visible with status "Under Review"
4. Click "Forward" button
5. ✅ **Expected**: 
   - Status changes to "Forwarded to Principal"
   - Success message appears

#### Step 4: Check Notification (Tab 3 - Principal)
1. Look at the notification bell in the header
2. ✅ **Expected**: Red badge shows "1" (unread notification)
3. Click the notification bell
4. ✅ **Expected**: Notification appears:
   - Title: "📥 New Complaint Forwarded"
   - Message: "Complaint "Test Complaint - WiFi Issue" from Devadharshini has been forwarded by Dr. Priya Rajendran for your review."
   - Type: Warning (yellow icon)
   - Timestamp: "Just now" or "1m ago"

#### Step 5: Resolve Complaint (Tab 3 - Principal)
1. Navigate to "Manage Complaints"
2. Find the complaint "Test Complaint - WiFi Issue"
3. ✅ **Expected**: Complaint visible with status "Forwarded to Principal"
4. Click "Resolve" button
5. ✅ **Expected**: Status changes to "Resolved"

#### Step 6: Check Student Notification (Tab 1 - Student)
1. Look at the notification bell
2. ✅ **Expected**: Red badge shows notifications
3. Click the notification bell
4. ✅ **Expected**: Two notifications:
   - "📤 Complaint Forwarded to Principal"
   - "✅ Complaint Resolved"
5. Check SMS notification popup
6. ✅ **Expected**: SMS confirmation appears showing message sent

---

## Test Scenario 2: Out-Pass Approval

### Objective
Test that when In-Charge approves an out-pass, the Principal receives an immediate notification for final approval.

### Steps

#### Step 1: Setup
1. Use **Tab 1** (Student)
2. Use **Tab 2** (In-Charge)
3. Use **Tab 3** (Principal)

#### Step 2: Submit Out-Pass (Tab 1 - Student)
1. Navigate to "New Out-pass"
2. Fill in the form:
   - Purpose: "Testing real-time notifications"
   - Start Date: Today
   - End Date: Tomorrow
   - Destination: "Test Location"
3. Click "Submit Out-pass Request"
4. ✅ **Expected**: Success message appears

#### Step 3: Approve Out-Pass (Tab 2 - In-Charge)
1. Navigate to "Manage Out-pass"
2. Find the out-pass request
3. ✅ **Expected**: Out-pass visible with status "Pending"
4. Click "Approve" button
5. ✅ **Expected**: 
   - Status changes to "Approved by In-charge"
   - Success message appears

#### Step 4: Check Notification (Tab 3 - Principal)
1. Look at the notification bell
2. ✅ **Expected**: Red badge shows new notification
3. Click the notification bell
4. ✅ **Expected**: Notification appears:
   - Title: "📥 Out-pass Requires Final Approval"
   - Message: "Out-pass request from Devadharshini has been approved by Dr. Priya Rajendran and requires your final approval."
   - Type: Info (blue icon)
   - Timestamp: "Just now" or "1m ago"

#### Step 5: Final Approval (Tab 3 - Principal)
1. Navigate to "Manage Out-pass"
2. Find the out-pass request
3. ✅ **Expected**: Out-pass visible with status "Approved by In-charge"
4. Click "Final Approve" button
5. ✅ **Expected**: Status changes to "Approved by Principal"

#### Step 6: Check Student Notification (Tab 1 - Student)
1. Look at the notification bell
2. ✅ **Expected**: Red badge shows notifications
3. Click the notification bell
4. ✅ **Expected**: Two notifications:
   - "🎉 Out-pass Approved by Hostel In-charge"
   - "✅ Out-pass Final Approval"
5. Check SMS notification popup
6. ✅ **Expected**: SMS confirmation appears showing message sent

---

## Test Scenario 3: Dashboard Statistics Update

### Objective
Test that dashboard statistics update in real-time when actions are taken.

### Steps

#### Step 1: Check Initial Stats (Tab 3 - Principal)
1. Navigate to "Dashboard"
2. Note the current statistics:
   - Total Complaints: X
   - Pending Review: Y
   - Resolved Issues: Z

#### Step 2: Forward Complaint (Tab 2 - In-Charge)
1. Navigate to "Manage Complaints"
2. Forward any complaint

#### Step 3: Check Updated Stats (Tab 3 - Principal)
1. Navigate back to "Dashboard"
2. ✅ **Expected**: Statistics updated automatically
   - Pending Review count may change
   - No page refresh needed

---

## Test Scenario 4: Multiple Notifications

### Objective
Test that multiple notifications are handled correctly.

### Steps

#### Step 1: Create Multiple Actions
1. **Tab 1 (Student)**: Submit 2 complaints
2. **Tab 2 (In-Charge)**: Forward both complaints
3. **Tab 1 (Student)**: Submit 2 out-pass requests
4. **Tab 2 (In-Charge)**: Approve both out-pass requests

#### Step 2: Check Notification Center (Tab 3 - Principal)
1. Click notification bell
2. ✅ **Expected**: 
   - 4 notifications visible
   - Red badge shows "4"
   - Notifications sorted by time (newest first)
   - Each notification shows correct type and icon

#### Step 3: Mark Notifications as Read
1. Click "Mark all read" button
2. ✅ **Expected**: 
   - All notifications marked as read
   - Red badge disappears
   - Background color changes from blue to white

#### Step 4: Delete Notifications
1. Click "X" button on a notification
2. ✅ **Expected**: 
   - Notification removed from list
   - Other notifications remain

---

## Test Scenario 5: Real-Time Without Refresh

### Objective
Test that notifications appear without page refresh.

### Steps

#### Step 1: Setup
1. **Tab 3 (Principal)**: Keep Dashboard open
2. **Tab 2 (In-Charge)**: Keep Manage Complaints open

#### Step 2: Forward Complaint
1. In **Tab 2**, forward a complaint
2. ✅ **Expected**: Status changes immediately

#### Step 3: Check Tab 3 Without Refresh
1. In **Tab 3**, look at notification bell
2. ✅ **Expected**: 
   - Red badge appears immediately
   - No page refresh needed
   - Notification is clickable

---

## Common Issues & Troubleshooting

### Issue 1: Notifications Not Appearing
**Symptoms**: Actions taken but no notifications appear

**Solutions**:
1. Check browser console for errors
2. Verify user roles are correct
3. Ensure notifications are not blocked by browser
4. Check that globalNotifications state is updating

### Issue 2: SMS Popup Not Showing
**Symptoms**: No SMS confirmation popup appears

**Solutions**:
1. Check browser console for errors
2. Verify phone number is registered
3. Check SMSService implementation
4. Look for console logs: "📱 SMS notification sent"

### Issue 3: Notification Bell Not Updating
**Symptoms**: Badge count doesn't update

**Solutions**:
1. Check that notifications are being added to state
2. Verify NotificationCenter component is receiving props
3. Check unread count calculation
4. Ensure state updates are triggering re-renders

### Issue 4: Wrong User Receiving Notification
**Symptoms**: Notification sent to wrong user

**Solutions**:
1. Verify user IDs are correct
2. Check notification.user_id matches intended recipient
3. Ensure demoUsers array has correct role assignments
4. Check notification filtering logic

---

## Success Criteria

### ✅ Test Passes If:
1. Notifications appear immediately after action
2. Principal receives notification when In-Charge forwards/approves
3. Student receives notification for all status changes
4. SMS confirmation popups appear
5. Dashboard statistics update in real-time
6. No page refresh required for updates
7. Notification bell shows correct unread count
8. Notifications can be marked as read
9. Notifications can be deleted
10. No console errors during testing

### ❌ Test Fails If:
1. Notifications don't appear
2. Wrong user receives notification
3. Page refresh required to see updates
4. Console errors appear
5. SMS popups don't show
6. Notification count is incorrect
7. Notifications can't be marked as read
8. Dashboard stats don't update

---

## Performance Testing

### Load Test
1. Submit 10 complaints as student
2. Forward all 10 as In-Charge
3. ✅ **Expected**: Principal receives 10 notifications
4. ✅ **Expected**: No lag or performance issues

### Stress Test
1. Submit 50 complaints
2. Forward all 50
3. ✅ **Expected**: System handles load gracefully
4. ✅ **Expected**: All notifications appear correctly

---

## Browser Testing

Test on multiple browsers:
- ✅ Chrome
- ✅ Firefox
- ✅ Edge
- ✅ Safari (if available)

---

## Mobile Testing

Test on mobile devices:
- ✅ Responsive design works
- ✅ Notifications visible on small screens
- ✅ Touch interactions work
- ✅ SMS popups display correctly

---

## Additional Notes

1. **Demo Data**: The system uses demo data, so all actions are simulated
2. **Console Logs**: Check browser console for detailed notification logs
3. **Network Tab**: Monitor network requests (if any)
4. **State Management**: Use React DevTools to inspect state changes

---

## Reporting Issues

If you find issues during testing:

1. **Document the Issue**:
   - What you were doing
   - What you expected
   - What actually happened
   - Browser and version
   - Screenshots if possible

2. **Check Console**:
   - Copy any error messages
   - Note any warnings
   - Check network tab

3. **Verify Steps**:
   - Can you reproduce the issue?
   - Does it happen every time?
   - Are there specific conditions?

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Tested By**: QA Team


