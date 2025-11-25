import { useState, useMemo } from 'react';
import { heroIconsMap } from '@/public/icons';

// Types
type EnrollmentRequest = {
  id: string;
  studentId: string;
  studentName: string;
  email: string;
  phone: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  semester: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'waitlisted';
  priority: 'high' | 'medium' | 'low';
  requestType: 'new_enrollment' | 'course_change' | 'late_enrollment' | 'section_change';
  previousCourse?: string;
  reason?: string;
  documents: EnrollmentDocument[];
  notes?: string;
};

type EnrollmentDocument = {
  id: string;
  name: string;
  type: 'transcript' | 'id_copy' | 'payment_proof' | 'medical_cert' | 'other';
  status: 'submitted' | 'verified' | 'rejected';
  uploadDate: string;
};

type Course = {
  id: string;
  code: string;
  name: string;
  capacity: number;
  enrolled: number;
  waitlist: number;
  status: 'open' | 'closed' | 'waitlist_only';
};

export default function StudentEnrollment() {
  const [enrollmentRequests, setEnrollmentRequests] = useState<EnrollmentRequest[]>([
    {
      id: 'enr001',
      studentId: 'ST2024001',
      studentName: 'Alice Johnson',
      email: 'alice.johnson@studentflow.com',
      phone: '+1234567890',
      courseId: 'cs301',
      courseName: 'Advanced Programming',
      courseCode: 'CS301',
      semester: 'Fall 2024',
      requestDate: '2024-10-28',
      status: 'pending',
      priority: 'high',
      requestType: 'late_enrollment',
      reason: 'Medical leave delayed registration',
      documents: [
        { id: 'doc1', name: 'Medical Certificate', type: 'medical_cert', status: 'submitted', uploadDate: '2024-10-28' },
        { id: 'doc2', name: 'Transcript', type: 'transcript', status: 'verified', uploadDate: '2024-10-27' }
      ],
      notes: 'Student was on medical leave, now cleared to enroll'
    },
    {
      id: 'enr002',
      studentId: 'ST2024002',
      studentName: 'Bob Smith',
      email: 'bob.smith@studentflow.com',
      phone: '+1234567891',
      courseId: 'cs201',
      courseName: 'Data Structures',
      courseCode: 'CS201',
      semester: 'Fall 2024',
      requestDate: '2024-10-27',
      status: 'approved',
      priority: 'medium',
      requestType: 'new_enrollment',
      documents: [
        { id: 'doc3', name: 'ID Copy', type: 'id_copy', status: 'verified', uploadDate: '2024-10-27' },
        { id: 'doc4', name: 'Payment Proof', type: 'payment_proof', status: 'verified', uploadDate: '2024-10-27' }
      ]
    },
    {
      id: 'enr003',
      studentId: 'ST2024003',
      studentName: 'Charlie Brown',
      email: 'charlie.brown@studentflow.com',
      phone: '+1234567892',
      courseId: 'wd101',
      courseName: 'Web Development',
      courseCode: 'WD101',
      semester: 'Fall 2024',
      requestDate: '2024-10-26',
      status: 'waitlisted',
      priority: 'low',
      requestType: 'section_change',
      previousCourse: 'WD101-Section A',
      reason: 'Schedule conflict with work',
      documents: [
        { id: 'doc5', name: 'Work Schedule', type: 'other', status: 'verified', uploadDate: '2024-10-26' }
      ]
    }
  ]);

  const [courses] = useState<Course[]>([
    { id: 'cs301', code: 'CS301', name: 'Advanced Programming', capacity: 35, enrolled: 28, waitlist: 3, status: 'open' },
    { id: 'cs201', code: 'CS201', name: 'Data Structures', capacity: 40, enrolled: 40, waitlist: 8, status: 'waitlist_only' },
    { id: 'wd101', code: 'WD101', name: 'Web Development', capacity: 30, enrolled: 30, waitlist: 5, status: 'closed' }
  ]);

  // State
  const [selectedView, setSelectedView] = useState<'requests' | 'courses' | 'analytics'>('requests');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<EnrollmentRequest | null>(null);
  const [showAddRequest, setShowAddRequest] = useState(false);

  // Filtered requests
  const filteredRequests = useMemo(() => {
    return enrollmentRequests.filter(request => {
      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
      const matchesType = typeFilter === 'all' || request.requestType === typeFilter;
      const matchesSearch = searchTerm === '' || 
        request.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.courseName.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesStatus && matchesType && matchesSearch;
    });
  }, [enrollmentRequests, statusFilter, typeFilter, searchTerm]);

  // Analytics
  const analytics = useMemo(() => {
    const total = enrollmentRequests.length;
    const pending = enrollmentRequests.filter(r => r.status === 'pending').length;
    const approved = enrollmentRequests.filter(r => r.status === 'approved').length;
    const rejected = enrollmentRequests.filter(r => r.status === 'rejected').length;
    const waitlisted = enrollmentRequests.filter(r => r.status === 'waitlisted').length;
    
    return { total, pending, approved, rejected, waitlisted };
  }, [enrollmentRequests]);

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-400 bg-yellow-900/20';
      case 'approved': return 'text-green-400 bg-green-900/20';
      case 'rejected': return 'text-red-400 bg-red-900/20';
      case 'waitlisted': return 'text-blue-400 bg-blue-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  // Get request type icon
  const getRequestTypeIcon = (type: string) => {
    switch (type) {
      case 'new_enrollment': return heroIconsMap.HiUserPlus;
      case 'course_change': return heroIconsMap.HiArrowsRightLeft;
      case 'late_enrollment': return heroIconsMap.HiClock;
      case 'section_change': return heroIconsMap.HiArrowPath;
      default: return heroIconsMap.HiDocumentText;
    }
  };

  // Update request status
  const updateRequestStatus = (id: string, status: EnrollmentRequest['status']) => {
    setEnrollmentRequests(prev => 
      prev.map(request => 
        request.id === id ? { ...request, status } : request
      )
    );
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-white flex items-center">
          <heroIconsMap.HiUserPlus className="w-7 h-7 mr-3 text-[#9C6FE4]" />
          Student Enrollment Management
        </h1>
        <p className="text-gray-400">Process student enrollment requests and manage course capacity</p>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6 bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex space-x-2">
            {[
              { id: 'requests', name: 'Enrollment Requests', icon: 'HiClipboardDocumentList' },
              { id: 'courses', name: 'Course Capacity', icon: 'HiAcademicCap' },
              { id: 'analytics', name: 'Analytics', icon: 'HiChartBar' }
            ].map(tab => {
              const IconComponent = heroIconsMap[tab.icon as keyof typeof heroIconsMap];
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedView(tab.id as any)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center ${
                    selectedView === tab.id
                      ? 'bg-gradient-to-r from-[#9C6FE4] to-[#8959df] text-white'
                      : 'bg-[#35323b] text-gray-300 hover:text-white hover:bg-[#423d4a]'
                  }`}
                >
                  <IconComponent className="w-4 h-4 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {selectedView === 'requests' && (
            <button
              onClick={() => setShowAddRequest(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center"
            >
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              New Request
            </button>
          )}
        </div>
      </div>

      {/* Requests View */}
      {selectedView === 'requests' && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.total}</div>
                  <div className="text-xs text-gray-300">Total Requests</div>
                </div>
                <div className="bg-[#9C6FE4]/20 p-2.5 rounded-full">
                  <heroIconsMap.HiClipboardDocumentList className="w-6 h-6 text-[#9C6FE4]" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.pending}</div>
                  <div className="text-xs text-gray-300">Pending</div>
                </div>
                <div className="bg-yellow-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiClock className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.approved}</div>
                  <div className="text-xs text-gray-300">Approved</div>
                </div>
                <div className="bg-green-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiCheckCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.waitlisted}</div>
                  <div className="text-xs text-gray-300">Waitlisted</div>
                </div>
                <div className="bg-blue-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiQueueList className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.rejected}</div>
                  <div className="text-xs text-gray-300">Rejected</div>
                </div>
                <div className="bg-red-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiXCircle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <input
                  type="text"
                  placeholder="Search requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>

              <div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="waitlisted">Waitlisted</option>
                </select>
              </div>

              <div>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                >
                  <option value="all">All Types</option>
                  <option value="new_enrollment">New Enrollment</option>
                  <option value="course_change">Course Change</option>
                  <option value="late_enrollment">Late Enrollment</option>
                  <option value="section_change">Section Change</option>
                </select>
              </div>

              <div>
                <button className="w-full px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md flex items-center justify-center">
                  <heroIconsMap.HiArrowDownTray className="w-4 h-4 mr-2" />
                  Export
                </button>
              </div>
            </div>
          </div>

          {/* Requests List */}
          <div className="space-y-4">
            {filteredRequests.map(request => {
              const IconComponent = getRequestTypeIcon(request.requestType);
              return (
                <div key={request.id} className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <IconComponent className="w-6 h-6 text-[#9C6FE4] mt-1" />
                      <div>
                        <h3 className="text-lg font-medium text-white">{request.studentName}</h3>
                        <p className="text-sm text-gray-400">{request.studentId} • {request.email}</p>
                        <p className="text-sm text-gray-300 mt-1">
                          {request.courseCode} - {request.courseName}
                        </p>
                        {request.reason && (
                          <p className="text-sm text-gray-400 mt-1">Reason: {request.reason}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(request.priority)}`}></div>
                        <span className={`text-sm ${getPriorityColor(request.priority)}`}>
                          {request.priority}
                        </span>
                      </div>
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">Request Details</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Type:</span>
                          <span className="text-white capitalize">{request.requestType.replace('_', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Date:</span>
                          <span className="text-white">{new Date(request.requestDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Semester:</span>
                          <span className="text-white">{request.semester}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">Documents ({request.documents.length})</h4>
                      <div className="space-y-1">
                        {request.documents.slice(0, 2).map(doc => (
                          <div key={doc.id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">{doc.name}</span>
                            <span className={`px-2 py-1 rounded text-xs ${
                              doc.status === 'verified' ? 'bg-green-900/20 text-green-400' :
                              doc.status === 'rejected' ? 'bg-red-900/20 text-red-400' :
                              'bg-yellow-900/20 text-yellow-400'
                            }`}>
                              {doc.status}
                            </span>
                          </div>
                        ))}
                        {request.documents.length > 2 && (
                          <div className="text-xs text-gray-500">
                            +{request.documents.length - 2} more documents
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <button 
                      onClick={() => setSelectedRequest(request)}
                      className="text-[#9C6FE4] hover:text-[#8959df] text-sm flex items-center"
                    >
                      <heroIconsMap.HiEye className="w-4 h-4 mr-1" />
                      View Details
                    </button>

                    <div className="flex space-x-2">
                      {request.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => updateRequestStatus(request.id, 'approved')}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => updateRequestStatus(request.id, 'waitlisted')}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
                          >
                            Waitlist
                          </button>
                          <button 
                            onClick={() => updateRequestStatus(request.id, 'rejected')}
                            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      
                      <button className="px-3 py-1 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                        Contact Student
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Courses View */}
      {selectedView === 'courses' && (
        <div className="space-y-6">
          <h2 className="text-lg font-medium text-white">Course Capacity Management</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => {
              const enrollmentPercentage = (course.enrolled / course.capacity) * 100;
              const getStatusColor = (status: string) => {
                switch (status) {
                  case 'open': return 'text-green-400 bg-green-900/20';
                  case 'closed': return 'text-red-400 bg-red-900/20';
                  case 'waitlist_only': return 'text-yellow-400 bg-yellow-900/20';
                  default: return 'text-gray-400 bg-gray-900/20';
                }
              };

              return (
                <div key={course.id} className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-medium text-white">{course.name}</h3>
                      <p className="text-sm text-gray-400">{course.code}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(course.status)}`}>
                      {course.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Enrollment</span>
                        <span className="text-white">{course.enrolled}/{course.capacity}</span>
                      </div>
                      <div className="w-full bg-[#35323b] rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            enrollmentPercentage >= 100 ? 'bg-red-500' :
                            enrollmentPercentage >= 80 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(enrollmentPercentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Waitlist:</span>
                      <span className="text-white">{course.waitlist} students</span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Available:</span>
                      <span className="text-white">{Math.max(0, course.capacity - course.enrolled)} spots</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                      Manage Capacity
                    </button>
                    <button className="px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                      <heroIconsMap.HiEllipsisVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Analytics View */}
      {selectedView === 'analytics' && (
        <div className="space-y-6">
          <h2 className="text-lg font-medium text-white">Enrollment Analytics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Processing Time</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Average Processing Time</span>
                  <span className="text-white font-medium">1.5 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Fastest Processing</span>
                  <span className="text-green-400 font-medium">2 hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Slowest Processing</span>
                  <span className="text-red-400 font-medium">5 days</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Success Rates</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Approval Rate</span>
                  <span className="text-green-400 font-medium">87.3%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Waitlist Rate</span>
                  <span className="text-yellow-400 font-medium">8.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Rejection Rate</span>
                  <span className="text-red-400 font-medium">4.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}