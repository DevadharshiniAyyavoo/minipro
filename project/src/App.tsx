import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AuthForm from './components/AuthForm';
import ComplaintForm from './components/ComplaintForm';
import OutPassForm from './components/OutPassForm';
import ComplaintsList from './components/ComplaintsList';
import OutPassList from './components/OutPassList';
import AttendancePage from './components/AttendancePage';
import OutPassReport from './components/OutPassReport';
import type { User, Complaint, OutPass, DashboardStats, Notification, AttendanceRecord } from './types';
import { NotificationService } from './services/notificationService';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Global state that persists across all user sessions
  const [globalComplaints, setGlobalComplaints] = useState<Complaint[]>([]);
  const [globalOutPasses, setGlobalOutPasses] = useState<OutPass[]>([]);
  const [globalNotifications, setGlobalNotifications] = useState<Notification[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  
  const [stats, setStats] = useState<DashboardStats>({
    totalComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
    totalOutPasses: 0,
    pendingOutPasses: 0,
    approvedOutPasses: 0,
  });
  const [selectedAttendanceDate, setSelectedAttendanceDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedReportMonth, setSelectedReportMonth] = useState<string>(new Date().toISOString().slice(0,7));

  // Demo data
  const demoUsers: User[] = [
    {
      id: '1',
      email: 'student@demo.com',
      full_name: 'Devadharshini',
      role: 'student',
      department: 'CSE',
      year: 3,
      room_number: 'A-101',
      phone_number: '9363311315',
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      email: 'incharge@demo.com',
      full_name: 'Dr. Priya Rajendran',
      role: 'hostel_incharge',
      phone_number: '9876543210',
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      email: 'principal@demo.com',
      full_name: 'Dr. Karthik Murugan',
      role: 'principal',
      phone_number: '9123456789',
      created_at: new Date().toISOString(),
    },
    // 50 Indian Girls Names for Attendance
    {
      id: '4',
      email: 'priya.sharma@demo.com',
      full_name: 'Priya Sharma',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'A-102',
      phone_number: '9876543211',
      created_at: new Date().toISOString(),
    },
    {
      id: '5',
      email: 'kavya.patel@demo.com',
      full_name: 'Kavya Patel',
      role: 'student',
      department: 'ECE',
      year: 1,
      room_number: 'B-201',
      phone_number: '9876543212',
      created_at: new Date().toISOString(),
    },
    {
      id: '6',
      email: 'ananya.singh@demo.com',
      full_name: 'Ananya Singh',
      role: 'student',
      department: 'IT',
      year: 3,
      room_number: 'A-103',
      phone_number: '9876543213',
      created_at: new Date().toISOString(),
    },
    {
      id: '7',
      email: 'isha.gupta@demo.com',
      full_name: 'Isha Gupta',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'B-202',
      phone_number: '9876543214',
      created_at: new Date().toISOString(),
    },
    {
      id: '8',
      email: 'riya.kumar@demo.com',
      full_name: 'Riya Kumar',
      role: 'student',
      department: 'EEE',
      year: 4,
      room_number: 'C-301',
      phone_number: '9876543215',
      created_at: new Date().toISOString(),
    },
    {
      id: '9',
      email: 'aditi.reddy@demo.com',
      full_name: 'Aditi Reddy',
      role: 'student',
      department: 'ECE',
      year: 1,
      room_number: 'A-104',
      phone_number: '9876543216',
      created_at: new Date().toISOString(),
    },
    {
      id: '10',
      email: 'sneha.verma@demo.com',
      full_name: 'Sneha Verma',
      role: 'student',
      department: 'IT',
      year: 2,
      room_number: 'B-203',
      phone_number: '9876543217',
      created_at: new Date().toISOString(),
    },
    {
      id: '11',
      email: 'tanya.agarwal@demo.com',
      full_name: 'Tanya Agarwal',
      role: 'student',
      department: 'CSE',
      year: 3,
      room_number: 'C-302',
      phone_number: '9876543218',
      created_at: new Date().toISOString(),
    },
    {
      id: '12',
      email: 'meera.mishra@demo.com',
      full_name: 'Meera Mishra',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'A-105',
      phone_number: '9876543219',
      created_at: new Date().toISOString(),
    },
    {
      id: '13',
      email: 'puja.jain@demo.com',
      full_name: 'Puja Jain',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'B-204',
      phone_number: '9876543220',
      created_at: new Date().toISOString(),
    },
    {
      id: '14',
      email: 'shreya.bansal@demo.com',
      full_name: 'Shreya Bansal',
      role: 'student',
      department: 'EEE',
      year: 2,
      room_number: 'C-303',
      phone_number: '9876543221',
      created_at: new Date().toISOString(),
    },
    {
      id: '15',
      email: 'neha.choudhary@demo.com',
      full_name: 'Neha Choudhary',
      role: 'student',
      department: 'CSE',
      year: 4,
      room_number: 'A-106',
      phone_number: '9876543222',
      created_at: new Date().toISOString(),
    },
    {
      id: '16',
      email: 'divya.saxena@demo.com',
      full_name: 'Divya Saxena',
      role: 'student',
      department: 'ECE',
      year: 3,
      room_number: 'B-205',
      phone_number: '9876543223',
      created_at: new Date().toISOString(),
    },
    {
      id: '17',
      email: 'sonali.tiwari@demo.com',
      full_name: 'Sonali Tiwari',
      role: 'student',
      department: 'IT',
      year: 2,
      room_number: 'C-304',
      phone_number: '9876543224',
      created_at: new Date().toISOString(),
    },
    {
      id: '18',
      email: 'aishwarya.singh@demo.com',
      full_name: 'Aishwarya Singh',
      role: 'student',
      department: 'EEE',
      year: 1,
      room_number: 'A-107',
      phone_number: '9876543225',
      created_at: new Date().toISOString(),
    },
    {
      id: '19',
      email: 'deepika.yadav@demo.com',
      full_name: 'Deepika Yadav',
      role: 'student',
      department: 'CSE',
      year: 3,
      room_number: 'B-206',
      phone_number: '9876543226',
      created_at: new Date().toISOString(),
    },
    {
      id: '20',
      email: 'pooja.malhotra@demo.com',
      full_name: 'Pooja Malhotra',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'C-305',
      phone_number: '9876543227',
      created_at: new Date().toISOString(),
    },
    {
      id: '21',
      email: 'swati.kapoor@demo.com',
      full_name: 'Swati Kapoor',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'A-108',
      phone_number: '9876543228',
      created_at: new Date().toISOString(),
    },
    {
      id: '22',
      email: 'rashmi.sharma@demo.com',
      full_name: 'Rashmi Sharma',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'B-207',
      phone_number: '9876543229',
      created_at: new Date().toISOString(),
    },
    {
      id: '23',
      email: 'jyoti.pandey@demo.com',
      full_name: 'Jyoti Pandey',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'C-306',
      phone_number: '9876543230',
      created_at: new Date().toISOString(),
    },
    {
      id: '24',
      email: 'varsha.rajput@demo.com',
      full_name: 'Varsha Rajput',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'A-109',
      phone_number: '9876543231',
      created_at: new Date().toISOString(),
    },
    {
      id: '25',
      email: 'preeti.singh@demo.com',
      full_name: 'Preeti Singh',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'B-208',
      phone_number: '9876543232',
      created_at: new Date().toISOString(),
    },
    {
      id: '26',
      email: 'rekha.agarwal@demo.com',
      full_name: 'Rekha Agarwal',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'C-307',
      phone_number: '9876543233',
      created_at: new Date().toISOString(),
    },
    {
      id: '27',
      email: 'sunita.gupta@demo.com',
      full_name: 'Sunita Gupta',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'A-110',
      phone_number: '9876543234',
      created_at: new Date().toISOString(),
    },
    {
      id: '28',
      email: 'manisha.patel@demo.com',
      full_name: 'Manisha Patel',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'B-209',
      phone_number: '9876543235',
      created_at: new Date().toISOString(),
    },
    {
      id: '29',
      email: 'kirti.kumar@demo.com',
      full_name: 'Kirti Kumar',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'C-308',
      phone_number: '9876543236',
      created_at: new Date().toISOString(),
    },
    {
      id: '30',
      email: 'sushma.reddy@demo.com',
      full_name: 'Sushma Reddy',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'A-111',
      phone_number: '9876543237',
      created_at: new Date().toISOString(),
    },
    {
      id: '31',
      email: 'uma.verma@demo.com',
      full_name: 'Uma Verma',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'B-210',
      phone_number: '9876543238',
      created_at: new Date().toISOString(),
    },
    {
      id: '32',
      email: 'laxmi.mishra@demo.com',
      full_name: 'Laxmi Mishra',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'C-309',
      phone_number: '9876543239',
      created_at: new Date().toISOString(),
    },
    {
      id: '33',
      email: 'sarita.jain@demo.com',
      full_name: 'Sarita Jain',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'A-112',
      phone_number: '9876543240',
      created_at: new Date().toISOString(),
    },
    {
      id: '34',
      email: 'geeta.bansal@demo.com',
      full_name: 'Geeta Bansal',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'B-211',
      phone_number: '9876543241',
      created_at: new Date().toISOString(),
    },
    {
      id: '35',
      email: 'savita.choudhary@demo.com',
      full_name: 'Savita Choudhary',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'C-310',
      phone_number: '9876543242',
      created_at: new Date().toISOString(),
    },
    {
      id: '36',
      email: 'pushpa.saxena@demo.com',
      full_name: 'Pushpa Saxena',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'A-113',
      phone_number: '9876543243',
      created_at: new Date().toISOString(),
    },
    {
      id: '37',
      email: 'kiran.tiwari@demo.com',
      full_name: 'Kiran Tiwari',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'B-212',
      phone_number: '9876543244',
      created_at: new Date().toISOString(),
    },
    {
      id: '38',
      email: 'mala.yadav@demo.com',
      full_name: 'Mala Yadav',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'C-311',
      phone_number: '9876543245',
      created_at: new Date().toISOString(),
    },
    {
      id: '39',
      email: 'chitra.malhotra@demo.com',
      full_name: 'Chitra Malhotra',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'A-114',
      phone_number: '9876543246',
      created_at: new Date().toISOString(),
    },
    {
      id: '40',
      email: 'suman.kapoor@demo.com',
      full_name: 'Suman Kapoor',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'B-213',
      phone_number: '9876543247',
      created_at: new Date().toISOString(),
    },
    {
      id: '41',
      email: 'madhuri.sharma@demo.com',
      full_name: 'Madhuri Sharma',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'C-312',
      phone_number: '9876543248',
      created_at: new Date().toISOString(),
    },
    {
      id: '42',
      email: 'nirmala.pandey@demo.com',
      full_name: 'Nirmala Pandey',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'A-115',
      phone_number: '9876543249',
      created_at: new Date().toISOString(),
    },
    {
      id: '43',
      email: 'lalita.rajput@demo.com',
      full_name: 'Lalita Rajput',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'B-214',
      phone_number: '9876543250',
      created_at: new Date().toISOString(),
    },
    {
      id: '44',
      email: 'indira.singh@demo.com',
      full_name: 'Indira Singh',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'C-313',
      phone_number: '9876543251',
      created_at: new Date().toISOString(),
    },
    {
      id: '45',
      email: 'radha.agarwal@demo.com',
      full_name: 'Radha Agarwal',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'A-116',
      phone_number: '9876543252',
      created_at: new Date().toISOString(),
    },
    {
      id: '46',
      email: 'sita.gupta@demo.com',
      full_name: 'Sita Gupta',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'B-215',
      phone_number: '9876543253',
      created_at: new Date().toISOString(),
    },
    {
      id: '47',
      email: 'ganga.patel@demo.com',
      full_name: 'Ganga Patel',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'C-314',
      phone_number: '9876543254',
      created_at: new Date().toISOString(),
    },
    {
      id: '48',
      email: 'yamuna.kumar@demo.com',
      full_name: 'Yamuna Kumar',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'A-117',
      phone_number: '9876543255',
      created_at: new Date().toISOString(),
    },
    {
      id: '49',
      email: 'ganga.reddy@demo.com',
      full_name: 'Ganga Reddy',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'B-216',
      phone_number: '9876543256',
      created_at: new Date().toISOString(),
    },
    {
      id: '50',
      email: 'saraswati.verma@demo.com',
      full_name: 'Saraswati Verma',
      role: 'student',
      department: 'EEE',
      year: 3,
      room_number: 'C-315',
      phone_number: '9876543257',
      created_at: new Date().toISOString(),
    },
    {
      id: '51',
      email: 'lakshmi.mishra@demo.com',
      full_name: 'Lakshmi Mishra',
      role: 'student',
      department: 'CSE',
      year: 2,
      room_number: 'A-118',
      phone_number: '9876543258',
      created_at: new Date().toISOString(),
    },
    {
      id: '52',
      email: 'durga.jain@demo.com',
      full_name: 'Durga Jain',
      role: 'student',
      department: 'ECE',
      year: 4,
      room_number: 'B-217',
      phone_number: '9876543259',
      created_at: new Date().toISOString(),
    },
    {
      id: '53',
      email: 'kali.bansal@demo.com',
      full_name: 'Kali Bansal',
      role: 'student',
      department: 'IT',
      year: 1,
      room_number: 'C-316',
      phone_number: '9876543260',
      created_at: new Date().toISOString(),
    },
  ];

  const demoComplaints: Complaint[] = [
    {
      id: '1',
      student_id: '1',
      title: 'WiFi connectivity issues in Room A-101',
      description: 'The WiFi connection has been very slow and frequently disconnects in my room. This is affecting my online classes and assignments.',
      category: 'internet',
      priority: 'high',
      status: 'under_review',
      is_anonymous: false,
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      student: demoUsers[0],
    },
    {
      id: '2',
      student_id: '1',
      title: 'Broken tap in common bathroom',
      description: 'The tap in the common bathroom on the 2nd floor is broken and water is leaking continuously.',
      category: 'maintenance',
      priority: 'medium',
      status: 'resolved',
      is_anonymous: false,
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      student: demoUsers[0],
    },
    {
      id: '3',
      student_id: '1',
      title: 'Food quality concerns',
      description: 'The food served in the mess has been of poor quality lately. Many students are getting sick.',
      category: 'food_quality',
      priority: 'urgent',
      status: 'forwarded_to_principal',
      is_anonymous: true,
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const demoOutPasses: OutPass[] = [
    {
      id: '1',
      student_id: '1',
      reason: 'Attending a job interview at Tech Corp',
      purpose: 'academic',
      departure_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      departure_time: '09:00',
      return_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      return_time: '18:00',
      destination: 'Tech Corp Office, Downtown',
      contact_number: '+1234567890',
      parent_name: 'Mr. Rajesh Kumar',
      parent_phone: '+919876543210',
      status: 'approved_by_incharge',
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      student: demoUsers[0],
    },
    {
      id: '2',
      student_id: '1',
      reason: 'Family emergency - need to visit home',
      purpose: 'family',
      departure_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      departure_time: '14:00',
      return_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      return_time: '20:00',
      destination: 'Home Town',
      contact_number: '+1234567890',
      parent_name: 'Mrs. Priya Devi',
      parent_phone: '+919123456789',
      status: 'pending',
      created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      student: demoUsers[0],
    },
  ];

  // Handle navigation from dashboard buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash && hash !== currentView) {
        setCurrentView(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentView]);

  useEffect(() => {
    // Initialize demo data
    setGlobalComplaints(demoComplaints);
    setGlobalOutPasses(demoOutPasses);
    updateStats(demoComplaints, demoOutPasses);
    // Seed empty attendance for today for demo student
    const today = new Date().toISOString().split('T')[0];
    setAttendanceRecords([
      {
        id: `${today}-1`,
        student_id: '1',
        date: today,
        status: 'present',
        department: demoUsers[0].department || 'CSE',
        year: (demoUsers[0].year as 1 | 2 | 3 | 4 | 5) || 3,
        room_number: demoUsers[0].room_number,
        created_at: new Date().toISOString(),
        student: demoUsers[0],
      },
    ]);
    
    // Request notification permission
    NotificationService.requestNotificationPermission();
    
    // Initialize with some demo notifications
    const demoNotifications: Notification[] = [
      NotificationService.createNotification(
        '1',
        '🎉 Welcome to Hostel Portal',
        'Your account has been set up successfully. You can now submit complaints and out-pass requests.',
        'success'
      ),
      NotificationService.createNotification(
        '1',
        '📱 SMS Notifications Enabled',
        'You will receive SMS notifications on your registered phone number for all status updates.',
        'info'
      ),
    ];
    setGlobalNotifications(demoNotifications);
  }, []);

  const updateStats = (complaintsData: Complaint[], outPassesData: OutPass[]) => {
    const newStats: DashboardStats = {
      totalComplaints: complaintsData.length,
      pendingComplaints: complaintsData.filter(c => 
        c.status === 'submitted' || c.status === 'under_review' || c.status === 'forwarded_to_principal'
      ).length,
      resolvedComplaints: complaintsData.filter(c => c.status === 'resolved').length,
      totalOutPasses: outPassesData.length,
      pendingOutPasses: outPassesData.filter(o => o.status === 'pending').length,
      approvedOutPasses: outPassesData.filter(o => 
        o.status === 'approved_by_incharge' || o.status === 'approved_by_principal'
      ).length,
    };
    setStats(newStats);
  };

  const upsertAttendance = (student: User, date: string, status: 'present' | 'absent') => {
    setAttendanceRecords(prev => {
      const existingIndex = prev.findIndex(
        r => r.student_id === student.id && r.date === date
      );
      const baseRecord: AttendanceRecord = {
        id: `${date}-${student.id}`,
        student_id: student.id,
        date,
        status,
        department: student.department || 'Unknown',
        year: (student.year as 1 | 2 | 3 | 4 | 5) || 1,
        room_number: student.room_number,
        created_at: new Date().toISOString(),
        student,
      };
      if (existingIndex >= 0) {
        const copy = [...prev];
        copy[existingIndex] = { ...copy[existingIndex], ...baseRecord, status };
        return copy;
      }
      return [...prev, baseRecord];
    });
  };

  const getAttendanceByDate = (date: string) => {
    return attendanceRecords.filter(r => r.date === date);
  };

  const bulkMarkAttendance = (studentIds: string[], date: string, status: 'present' | 'absent') => {
    const studentsToUpdate = demoUsers.filter(u => studentIds.includes(u.id));
    
    setAttendanceRecords(prev => {
      const newRecords = [...prev];
      
      studentsToUpdate.forEach(student => {
        const existingIndex = newRecords.findIndex(
          r => r.student_id === student.id && r.date === date
        );
        
        const baseRecord: AttendanceRecord = {
          id: `${date}-${student.id}`,
          student_id: student.id,
          date,
          status,
          department: student.department || 'Unknown',
          year: (student.year as 1 | 2 | 3 | 4 | 5) || 1,
          room_number: student.room_number,
          created_at: new Date().toISOString(),
          student,
        };
        
        if (existingIndex >= 0) {
          newRecords[existingIndex] = { ...newRecords[existingIndex], ...baseRecord, status };
        } else {
          newRecords.push(baseRecord);
        }
      });
      
      return newRecords;
    });
  };

  const handleLogin = async (email: string, password: string) => {
    // Demo authentication
    const user = demoUsers.find(u => u.email === email);
    if (user && password === 'password') {
      setCurrentUser(user);
      setCurrentView('dashboard');
    } else {
      alert('Invalid credentials. Use demo accounts with password: "password"');
    }
  };

  const handleRegister = async (userData: any) => {
    // Demo registration
    const newUser: User = {
      id: Date.now().toString(),
      ...userData,
      created_at: new Date().toISOString(),
    };
    setCurrentUser(newUser);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  const handleSubmitComplaint = async (complaintData: any) => {
    const newComplaint: Complaint = {
      id: Date.now().toString(),
      student_id: currentUser!.id,
      ...complaintData,
      status: 'submitted',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      student: currentUser!,
    };

    // Add to global complaints (visible to all users)
    const updatedComplaints = [...globalComplaints, newComplaint];
    setGlobalComplaints(updatedComplaints);
    updateStats(updatedComplaints, globalOutPasses);
    
    // Simulate file upload processing and show success message
    if (complaintData.evidence_files && complaintData.evidence_files.length > 0) {
      console.log(`📁 Processing ${complaintData.evidence_files.length} image(s) for complaint:`, complaintData.evidence_files.map((f: File) => f.name));
    }
    
    setCurrentView('complaints');
    alert(`Complaint submitted successfully! ${complaintData.evidence_files?.length ? `${complaintData.evidence_files.length} image(s) uploaded.` : ''}`);
    
    // Notify all in-charge and principal users about new complaint
    const newNotification = NotificationService.createNotification(
      'all_admins',
      '📝 New Complaint Submitted',
      `A new ${newComplaint.priority} priority complaint "${newComplaint.title}" has been submitted by ${currentUser!.full_name}.`,
      'info',
      newComplaint.id,
      'complaint'
    );
    setGlobalNotifications(prev => [newNotification, ...prev]);
  };

  const handleSubmitOutPass = async (outPassData: any) => {
    const newOutPass: OutPass = {
      id: Date.now().toString(),
      student_id: currentUser!.id,
      ...outPassData,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      student: currentUser!,
    };

    // Add to global out-passes (visible to all users)
    const updatedOutPasses = [...globalOutPasses, newOutPass];
    setGlobalOutPasses(updatedOutPasses);
    updateStats(globalComplaints, updatedOutPasses);
    
    setCurrentView('outpass');
    alert('Out-pass request submitted successfully!');
    
    // Notify all in-charge and principal users about new out-pass request
    const newNotification = NotificationService.createNotification(
      'all_admins',
      '🎫 New Out-pass Request',
      `A new out-pass request for "${newOutPass.purpose}" has been submitted by ${currentUser!.full_name} for ${newOutPass.departure_date}.`,
      'info',
      newOutPass.id,
      'outpass'
    );
    setGlobalNotifications(prev => [newNotification, ...prev]);
  };

  const handleUpdateComplaintStatus = (complaintId: string, status: string, notes?: string) => {
    const updatedComplaints = globalComplaints.map(complaint => 
      complaint.id === complaintId 
        ? { 
            ...complaint, 
            status: status as any, 
            updated_at: new Date().toISOString(),
            ...(notes && { 
              [currentUser?.role === 'principal' ? 'principal_notes' : 'hostel_incharge_notes']: notes 
            })
          }
        : complaint
    );
    setGlobalComplaints(updatedComplaints);
    updateStats(updatedComplaints, globalOutPasses);
    
    // Send notification to student
    const complaint = globalComplaints.find(c => c.id === complaintId);
    if (complaint && complaint.student_id !== currentUser?.id) {
      const student = complaint.student || demoUsers.find(u => u.id === complaint.student_id);
      const notification = NotificationService.sendComplaintStatusNotification(
        complaint.student_id,
        complaintId,
        status,
        complaint.title,
        student?.email || 'student@demo.com',
        student?.full_name || 'Student',
        student?.phone_number || '9363311315'
      );
      setGlobalNotifications(prev => [notification, ...prev]);
    }

    // Send notification to principal when in-charge forwards complaint
    if (status === 'forwarded_to_principal' && currentUser?.role === 'hostel_incharge') {
      const complaint = globalComplaints.find(c => c.id === complaintId);
      if (complaint) {
        const student = complaint.student || demoUsers.find(u => u.id === complaint.student_id);
        const principal = demoUsers.find(u => u.role === 'principal');
        if (principal) {
          const principalNotification = NotificationService.sendPrincipalNotification(
            principal.id,
            complaintId,
            complaint.title,
            student?.full_name || 'Student',
            currentUser.full_name
          );
          setGlobalNotifications(prev => [principalNotification, ...prev]);
        }
      }
    }
  };

  const handleUpdateOutPassStatus = (outPassId: string, status: string, notes?: string) => {
    const updatedOutPasses = globalOutPasses.map(outPass => 
      outPass.id === outPassId 
        ? { 
            ...outPass, 
            status: status as any, 
            updated_at: new Date().toISOString(),
            approved_by: currentUser?.full_name,
            ...(notes && { rejection_reason: notes })
          }
        : outPass
    );
    setGlobalOutPasses(updatedOutPasses);
    updateStats(globalComplaints, updatedOutPasses);
    
    // Send notification to student
    const outPass = globalOutPasses.find(o => o.id === outPassId);
    if (outPass && outPass.student_id !== currentUser?.id) {
      const student = outPass.student || demoUsers.find(u => u.id === outPass.student_id);
      const notification = NotificationService.sendOutPassApprovalNotification(
        outPass.student_id,
        outPassId,
        status,
        currentUser?.full_name || 'Administrator',
        student?.email || 'student@demo.com',
        student?.full_name || 'Student',
        student?.phone_number || '9363311315',
        notes
      );
      setGlobalNotifications(prev => [notification, ...prev]);
    }

    // Send notification to principal when in-charge approves out-pass
    if (status === 'approved_by_incharge' && currentUser?.role === 'hostel_incharge') {
      const outPass = globalOutPasses.find(o => o.id === outPassId);
      if (outPass) {
        const student = outPass.student || demoUsers.find(u => u.id === outPass.student_id);
        const principal = demoUsers.find(u => u.role === 'principal');
        if (principal) {
          const principalNotification = NotificationService.sendPrincipalOutPassNotification(
            principal.id,
            outPassId,
            student?.full_name || 'Student',
            currentUser.full_name
          );
          setGlobalNotifications(prev => [principalNotification, ...prev]);
        }
      }
    }
  };

  const getFilteredComplaints = () => {
    if (currentUser?.role === 'student') {
      return globalComplaints.filter(c => c.student_id === currentUser.id);
    }
    return globalComplaints;
  };

  const getFilteredOutPasses = () => {
    if (currentUser?.role === 'student') {
      return globalOutPasses.filter(o => o.student_id === currentUser.id);
    }
    return globalOutPasses;
  };

  const handleMarkNotificationAsRead = (notificationId: string) => {
    setGlobalNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllNotificationsAsRead = () => {
    setGlobalNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleDeleteNotification = (notificationId: string) => {
    setGlobalNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const getCurrentUserNotifications = () => {
    return globalNotifications
      .filter(notification => 
        notification.user_id === currentUser?.id || 
        (notification.user_id === 'all_admins' && currentUser?.role !== 'student')
      )
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  };

  if (!currentUser) {
    return <AuthForm onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard currentUser={currentUser} stats={stats} />;
      
      case 'new-complaint':
        return (
          <ComplaintForm 
            onSubmit={handleSubmitComplaint}
            onCancel={() => setCurrentView('dashboard')}
          />
        );
      
      case 'new-outpass':
        return (
          <OutPassForm 
            onSubmit={handleSubmitOutPass}
            onCancel={() => setCurrentView('dashboard')}
          />
        );
      
      case 'complaints':
      case 'manage-complaints':
        return (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">
                {currentUser.role === 'student' ? 'My Complaints' : 'Manage Complaints'}
              </h1>
              <p className="text-gray-600">
                {currentUser.role === 'student' 
                  ? 'Track the status of your submitted complaints'
                  : 'Review and manage student complaints'
                }
              </p>
            </div>
            <ComplaintsList 
              complaints={getFilteredComplaints()}
              currentUserRole={currentUser.role}
              onViewDetails={(complaint) => alert(`Viewing details for: ${complaint.title}`)}
              onUpdateStatus={handleUpdateComplaintStatus}
            />
          </div>
        );
      
      case 'outpass':
      case 'manage-outpass':
        return (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">
                {currentUser.role === 'student' ? 'My Out-pass Requests' : 'Manage Out-pass Requests'}
              </h1>
              <p className="text-gray-600">
                {currentUser.role === 'student' 
                  ? 'Track the status of your out-pass requests'
                  : 'Review and approve student out-pass requests'
                }
              </p>
            </div>
            <OutPassList 
              outPasses={getFilteredOutPasses()}
              currentUserRole={currentUser.role}
              onUpdateStatus={handleUpdateOutPassStatus}
            />
          </div>
        );
      
      case 'attendance':
        return (
          <AttendancePage
            students={demoUsers.filter(u => u.role === 'student')}
            date={selectedAttendanceDate}
            records={getAttendanceByDate(selectedAttendanceDate)}
            onChangeDate={(d) => setSelectedAttendanceDate(d)}
            onMark={(student, date, status) => upsertAttendance(student, date, status)}
            onBulkMark={(studentIds, date, status) => bulkMarkAttendance(studentIds, date, status)}
          />
        );

      case 'reports':
        return (
          <OutPassReport
            outPasses={getFilteredOutPasses()}
            month={selectedReportMonth}
            onChangeMonth={(m) => setSelectedReportMonth(m)}
          />
        );
      
      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Settings</h2>
            <p className="text-gray-600">
              System configuration, user management, notification settings, and other 
              administrative controls would be available here.
            </p>
          </div>
        );
      
      default:
        return <Dashboard currentUser={currentUser} stats={stats} />;
    }
  };

  return (
    <Layout
      currentUser={currentUser}
      currentView={currentView}
      onViewChange={setCurrentView}
      onLogout={handleLogout}
      notifications={getCurrentUserNotifications()}
      onMarkNotificationAsRead={handleMarkNotificationAsRead}
      onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
      onDeleteNotification={handleDeleteNotification}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;