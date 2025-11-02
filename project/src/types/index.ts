export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'student' | 'hostel_incharge' | 'principal';
  department?: string;
  year?: 1 | 2 | 3 | 4 | 5;
  room_number?: string;
  phone_number?: string;
  created_at: string;
}

export interface Complaint {
  id: string;
  student_id: string;
  title: string;
  description: string;
  category: 'maintenance' | 'food_quality' | 'safety' | 'internet' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'submitted' | 'under_review' | 'forwarded_to_principal' | 'resolved' | 'rejected';
  is_anonymous: boolean;
  evidence_url?: string;
  hostel_incharge_notes?: string;
  principal_notes?: string;
  created_at: string;
  updated_at: string;
  student?: User;
}

export interface OutPass {
  id: string;
  student_id: string;
  reason: string;
  purpose: 'academic' | 'personal' | 'medical' | 'family' | 'other';
  departure_date: string;
  departure_time: string;
  return_date: string;
  return_time: string;
  destination: string;
  contact_number: string;
  parent_name: string;
  parent_phone: string;
  status: 'pending' | 'approved_by_incharge' | 'approved_by_principal' | 'rejected';
  approved_by?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
  student?: User;
}

export interface DashboardStats {
  totalComplaints: number;
  pendingComplaints: number;
  resolvedComplaints: number;
  totalOutPasses: number;
  pendingOutPasses: number;
  approvedOutPasses: number;
}

export interface AttendanceRecord {
  id: string;
  student_id: string;
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent';
  department: string;
  year: 1 | 2 | 3 | 4 | 5;
  room_number?: string;
  created_at: string;
  student?: User;
}
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  read: boolean;
  created_at: string;
  related_id?: string;
  related_type?: 'complaint' | 'outpass';
}