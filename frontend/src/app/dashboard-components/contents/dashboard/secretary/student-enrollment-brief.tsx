import { useState } from 'react';
import { heroIconsMap } from '@/public/icons';

type EnrollmentRequest = {
  id: string;
  studentName: string;
  studentId: string;
  courseName: string;
  courseCode: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  priority: 'high' | 'medium' | 'low';
};

const StudentEnrollmentBrief = () => {
  const [enrollmentRequests] = useState<EnrollmentRequest[]>([
    {
      id: '1',
      studentName: 'Alice Johnson',
      studentId: 'ST2024001',
      courseName: 'Advanced Programming',
      courseCode: 'CS301',
      requestDate: '2024-10-28',
      status: 'pending',
      priority: 'high'
    },
    {
      id: '2',
      studentName: 'Bob Smith',
      studentId: 'ST2024002',
      courseName: 'Data Structures',
      courseCode: 'CS201',
      requestDate: '2024-10-27',
      status: 'pending',
      priority: 'medium'
    },
    {
      id: '3',
      studentName: 'Charlie Brown',
      studentId: 'ST2024003',
      courseName: 'Web Development',
      courseCode: 'WD101',
      requestDate: '2024-10-26',
      status: 'approved',
      priority: 'low'
    }
  ]);

  const pendingCount = enrollmentRequests.filter(req => req.status === 'pending').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-400 bg-yellow-900/20';
      case 'approved': return 'text-green-400 bg-green-900/20';
      case 'rejected': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <heroIconsMap.HiUserPlus className="w-6 h-6 text-[#9C6FE4] mr-3" />
          <div>
            <h3 className="text-lg font-medium text-white">Student Enrollment</h3>
            <p className="text-sm text-gray-400">Manage student enrollment requests</p>
          </div>
        </div>
        {pendingCount > 0 && (
          <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {pendingCount}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-[#35323b] rounded-md">
          <div className="text-xl font-bold text-yellow-400">{pendingCount}</div>
          <div className="text-xs text-gray-400">Pending</div>
        </div>
        <div className="text-center p-3 bg-[#35323b] rounded-md">
          <div className="text-xl font-bold text-green-400">
            {enrollmentRequests.filter(req => req.status === 'approved').length}
          </div>
          <div className="text-xs text-gray-400">Approved</div>
        </div>
        <div className="text-center p-3 bg-[#35323b] rounded-md">
          <div className="text-xl font-bold text-white">{enrollmentRequests.length}</div>
          <div className="text-xs text-gray-400">Total</div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="space-y-3 mb-4">
        <h4 className="text-sm font-medium text-gray-300">Recent Requests</h4>
        {enrollmentRequests.slice(0, 3).map(request => (
          <div key={request.id} className="p-3 bg-[#35323b] rounded-md">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-white text-sm">{request.studentName}</span>
                <span className={`w-2 h-2 rounded-full ${getPriorityColor(request.priority)}`}></span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(request.status)}`}>
                {request.status}
              </span>
            </div>
            <div className="text-xs text-gray-400">
              {request.courseCode} - {request.courseName}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {new Date(request.requestDate).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md text-sm flex items-center justify-center">
          <heroIconsMap.HiEye className="w-4 h-4 mr-2" />
          View All
        </button>
        <button className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md text-sm">
          <heroIconsMap.HiPlus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default StudentEnrollmentBrief;