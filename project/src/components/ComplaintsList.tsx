import React from 'react';
import { FileText, Clock, CheckCircle, XCircle, AlertTriangle, Eye, Calendar, User } from 'lucide-react';
import type { Complaint } from '../types';

interface ComplaintsListProps {
  complaints: Complaint[];
  currentUserRole: string;
  onViewDetails: (complaint: Complaint) => void;
  onUpdateStatus?: (complaintId: string, status: string, notes?: string) => void;
}

export default function ComplaintsList({ 
  complaints, 
  currentUserRole, 
  onViewDetails, 
  onUpdateStatus 
}: ComplaintsListProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'under_review':
        return <AlertTriangle className="h-4 w-4 text-blue-500" />;
      case 'forwarded_to_principal':
        return <AlertTriangle className="h-4 w-4 text-purple-500" />;
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800';
      case 'under_review':
        return 'bg-blue-100 text-blue-800';
      case 'forwarded_to_principal':
        return 'bg-purple-100 text-purple-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'urgent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (complaints.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No complaints found</h3>
        <p className="text-gray-500">
          {currentUserRole === 'student' 
            ? "You haven't submitted any complaints yet."
            : "No complaints to review at the moment."
          }
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {complaints.map((complaint) => (
        <div key={complaint.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-lg font-medium text-gray-900">{complaint.title}</h3>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(complaint.status)}`}>
                  {getStatusIcon(complaint.status)}
                  <span className="ml-1 capitalize">{complaint.status.replace('_', ' ')}</span>
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
                  {complaint.priority.toUpperCase()}
                </span>
              </div>

              <p className="text-gray-600 mb-3 line-clamp-2">{complaint.description}</p>

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <FileText className="h-4 w-4 mr-1" />
                  <span className="capitalize">{complaint.category.replace('_', ' ')}</span>
                </div>
                {!complaint.is_anonymous && complaint.student && currentUserRole !== 'student' && (
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span>{complaint.student.full_name}</span>
                  </div>
                )}
                {complaint.is_anonymous && currentUserRole !== 'student' && (
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span className="italic">Anonymous</span>
                  </div>
                )}
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{formatDate(complaint.created_at)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={() => onViewDetails(complaint)}
                className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <Eye className="h-4 w-4 mr-1" />
                View
              </button>

              {currentUserRole !== 'student' && onUpdateStatus && complaint.status !== 'resolved' && complaint.status !== 'rejected' && (
                <div className="flex space-x-1">
                  {complaint.status === 'submitted' && (
                    <>
                      <button
                        onClick={() => onUpdateStatus(complaint.id, 'under_review')}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Review
                      </button>
                      <button
                        onClick={() => onUpdateStatus(complaint.id, 'rejected')}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  
                  {complaint.status === 'under_review' && currentUserRole === 'hostel_incharge' && (
                    <>
                      <button
                        onClick={() => onUpdateStatus(complaint.id, 'forwarded_to_principal')}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                      >
                        Forward
                      </button>
                      <button
                        onClick={() => onUpdateStatus(complaint.id, 'resolved')}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                      >
                        Resolve
                      </button>
                    </>
                  )}

                  {(complaint.status === 'forwarded_to_principal' || complaint.status === 'under_review') && currentUserRole === 'principal' && (
                    <button
                      onClick={() => onUpdateStatus(complaint.id, 'resolved')}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      Resolve
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}