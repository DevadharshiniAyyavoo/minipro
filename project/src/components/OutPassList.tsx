import React from 'react';
import { CreditCard, Clock, CheckCircle, XCircle, Calendar, MapPin, User, Phone } from 'lucide-react';
import type { OutPass } from '../types';

interface OutPassListProps {
  outPasses: OutPass[];
  currentUserRole: string;
  onUpdateStatus?: (outPassId: string, status: string, notes?: string) => void;
}

export default function OutPassList({ outPasses, currentUserRole, onUpdateStatus }: OutPassListProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'approved_by_incharge':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'approved_by_principal':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved_by_incharge':
        return 'bg-blue-100 text-blue-800';
      case 'approved_by_principal':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPurposeColor = (purpose: string) => {
    switch (purpose) {
      case 'academic':
        return 'bg-blue-100 text-blue-800';
      case 'medical':
        return 'bg-red-100 text-red-800';
      case 'family':
        return 'bg-purple-100 text-purple-800';
      case 'personal':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (outPasses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No out-pass requests found</h3>
        <p className="text-gray-500">
          {currentUserRole === 'student' 
            ? "You haven't submitted any out-pass requests yet."
            : "No out-pass requests to review at the moment."
          }
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {outPasses.map((outPass) => (
        <div key={outPass.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(outPass.status)}`}>
                  {getStatusIcon(outPass.status)}
                  <span className="ml-1 capitalize">{outPass.status.replace('_', ' ')}</span>
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPurposeColor(outPass.purpose)}`}>
                  {outPass.purpose.toUpperCase()}
                </span>
              </div>

              <p className="text-gray-900 font-medium mb-2">{outPass.reason}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Destination:</strong> {outPass.destination}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Contact:</strong> {outPass.contact_number}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div className="flex items-center text-sm text-gray-600">
                  <User className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Parent/Guardian:</strong> {outPass.parent_name}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Parent Phone:</strong> {outPass.parent_phone}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Departure:</strong> {formatDate(outPass.departure_date)} at {formatTime(outPass.departure_time)}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Return:</strong> {formatDate(outPass.return_date)} at {formatTime(outPass.return_time)}</span>
                </div>
              </div>

              {outPass.student && currentUserRole !== 'student' && (
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <User className="h-4 w-4 mr-2 text-gray-400" />
                  <span><strong>Student:</strong> {outPass.student.full_name}</span>
                  {outPass.student.room_number && (
                    <span className="ml-2 text-gray-500">Room: {outPass.student.room_number}</span>
                  )}
                </div>
              )}

              {outPass.rejection_reason && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-800">
                    <strong>Rejection Reason:</strong> {outPass.rejection_reason}
                  </p>
                </div>
              )}
            </div>

            {currentUserRole !== 'student' && onUpdateStatus && outPass.status !== 'approved_by_principal' && outPass.status !== 'rejected' && (
              <div className="flex items-center space-x-2 ml-4">
                {outPass.status === 'pending' && currentUserRole === 'hostel_incharge' && (
                  <>
                    <button
                      onClick={() => onUpdateStatus(outPass.id, 'approved_by_incharge')}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        const reason = prompt('Please provide a reason for rejection:');
                        if (reason) {
                          onUpdateStatus(outPass.id, 'rejected', reason);
                        }
                      }}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </button>
                  </>
                )}

                {outPass.status === 'approved_by_incharge' && currentUserRole === 'principal' && (
                  <>
                    <button
                      onClick={() => onUpdateStatus(outPass.id, 'approved_by_principal')}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Final Approve
                    </button>
                    <button
                      onClick={() => {
                        const reason = prompt('Please provide a reason for rejection:');
                        if (reason) {
                          onUpdateStatus(outPass.id, 'rejected', reason);
                        }
                      }}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Submitted on {formatDate(outPass.created_at)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}