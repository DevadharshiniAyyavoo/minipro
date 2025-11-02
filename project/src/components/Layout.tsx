import React from 'react';
import { User, LogOut, Home, FileText, CreditCard, BarChart3, Settings } from 'lucide-react';
import NotificationCenter from './NotificationCenter';
import type { Notification } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: any;
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
  notifications: Notification[];
  onMarkNotificationAsRead: (notificationId: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onDeleteNotification: (notificationId: string) => void;
}

export default function Layout({ 
  children, 
  currentUser, 
  currentView, 
  onViewChange, 
  onLogout,
  notifications,
  onMarkNotificationAsRead,
  onMarkAllNotificationsAsRead,
  onDeleteNotification
}: LayoutProps) {
  const getNavigationItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
    ];

    if (currentUser?.role === 'student') {
      return [
        ...baseItems,
        { id: 'complaints', label: 'My Complaints', icon: FileText },
        { id: 'outpass', label: 'Out-pass Requests', icon: CreditCard },
        { id: 'new-complaint', label: 'New Complaint', icon: FileText },
        { id: 'new-outpass', label: 'New Out-pass', icon: CreditCard },
      ];
    } else {
      return [
        ...baseItems,
        { id: 'attendance', label: 'Attendance', icon: FileText },
        { id: 'manage-complaints', label: 'Manage Complaints', icon: FileText },
        { id: 'manage-outpass', label: 'Manage Out-pass', icon: CreditCard },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
        { id: 'settings', label: 'Settings', icon: Settings },
      ];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-lg p-2">
                <Home className="h-6 w-6 text-white" />
              </div>
              <h1 className="ml-3 text-xl font-semibold text-gray-900">
                Digital Hostel Complaint Tracking and Outpass Portal
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={onMarkNotificationAsRead}
                onMarkAllAsRead={onMarkAllNotificationsAsRead}
                onDeleteNotification={onDeleteNotification}
              />
              
              {/* Phone Notification Indicator */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span className="font-medium text-emerald-600">{currentUser?.phone_number || 'No phone'}</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">SMS Ready</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">
                  {currentUser?.full_name}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800 capitalize">
                  {currentUser?.role?.replace('_', ' ')}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white shadow-sm min-h-screen border-r border-gray-200">
          <div className="p-4">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onViewChange(item.id)}
                      className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        currentView === item.id
                          ? 'bg-gradient-to-r from-teal-50 to-cyan-50 text-teal-700 border-l-4 border-teal-500'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}