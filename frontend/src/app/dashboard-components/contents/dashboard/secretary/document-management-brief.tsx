import { useState } from 'react';
import { heroIconsMap } from '@/public/icons';

type DocumentRequest = {
  id: string;
  studentName: string;
  studentId: string;
  documentType: string;
  requestDate: string;
  status: 'pending' | 'processing' | 'ready' | 'delivered';
  urgency: 'normal' | 'urgent';
};

const DocumentManagementBrief = () => {
  const [documentRequests] = useState<DocumentRequest[]>([
    {
      id: '1',
      studentName: 'Alice Johnson',
      studentId: 'ST2024001',
      documentType: 'Transcript',
      requestDate: '2024-10-28',
      status: 'pending',
      urgency: 'urgent'
    },
    {
      id: '2',
      studentName: 'Bob Smith',
      studentId: 'ST2024002',
      documentType: 'Enrollment Certificate',
      requestDate: '2024-10-27',
      status: 'processing',
      urgency: 'normal'
    },
    {
      id: '3',
      studentName: 'Charlie Brown',
      studentId: 'ST2024003',
      documentType: 'Grade Report',
      requestDate: '2024-10-26',
      status: 'ready',
      urgency: 'normal'
    },
    {
      id: '4',
      studentName: 'Diana Wilson',
      studentId: 'ST2024004',
      documentType: 'Diploma Copy',
      requestDate: '2024-10-25',
      status: 'delivered',
      urgency: 'normal'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-400 bg-yellow-900/20';
      case 'processing': return 'text-blue-400 bg-blue-900/20';
      case 'ready': return 'text-green-400 bg-green-900/20';
      case 'delivered': return 'text-gray-400 bg-gray-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'transcript': return heroIconsMap.HiDocumentText;
      case 'enrollment certificate': return heroIconsMap.HiIdentification;
      case 'grade report': return heroIconsMap.HiChartBar;
      case 'diploma copy': return heroIconsMap.HiAcademicCap;
      default: return heroIconsMap.HiDocument;
    }
  };

  const pendingCount = documentRequests.filter(req => req.status === 'pending').length;
  const urgentCount = documentRequests.filter(req => req.urgency === 'urgent' && req.status !== 'delivered').length;

  return (
    <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <heroIconsMap.HiDocumentDuplicate className="w-6 h-6 text-[#9C6FE4] mr-3" />
          <div>
            <h3 className="text-lg font-medium text-white">Document Management</h3>
            <p className="text-sm text-gray-400">Process student document requests</p>
          </div>
        </div>
        <div className="flex space-x-2">
          {urgentCount > 0 && (
            <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {urgentCount} urgent
            </div>
          )}
          {pendingCount > 0 && (
            <div className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {pendingCount}
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="text-center p-2 bg-[#35323b] rounded-md">
          <div className="text-lg font-bold text-yellow-400">{pendingCount}</div>
          <div className="text-xs text-gray-400">Pending</div>
        </div>
        <div className="text-center p-2 bg-[#35323b] rounded-md">
          <div className="text-lg font-bold text-blue-400">
            {documentRequests.filter(req => req.status === 'processing').length}
          </div>
          <div className="text-xs text-gray-400">Processing</div>
        </div>
        <div className="text-center p-2 bg-[#35323b] rounded-md">
          <div className="text-lg font-bold text-green-400">
            {documentRequests.filter(req => req.status === 'ready').length}
          </div>
          <div className="text-xs text-gray-400">Ready</div>
        </div>
        <div className="text-center p-2 bg-[#35323b] rounded-md">
          <div className="text-lg font-bold text-gray-400">
            {documentRequests.filter(req => req.status === 'delivered').length}
          </div>
          <div className="text-xs text-gray-400">Delivered</div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="space-y-2 mb-4">
        <h4 className="text-sm font-medium text-gray-300">Recent Requests</h4>
        {documentRequests.slice(0, 3).map(request => {
          const IconComponent = getDocumentIcon(request.documentType);
          return (
            <div key={request.id} className="p-3 bg-[#35323b] rounded-md">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <IconComponent className="w-4 h-4 text-[#9C6FE4]" />
                  <span className="font-medium text-white text-sm">{request.documentType}</span>
                  {request.urgency === 'urgent' && (
                    <heroIconsMap.HiExclamationTriangle className="w-4 h-4 text-red-400" />
                  )}
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
              </div>
              <div className="text-xs text-gray-400">
                {request.studentName} ({request.studentId})
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(request.requestDate).toLocaleDateString()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md text-sm flex items-center justify-center">
          <heroIconsMap.HiEye className="w-4 h-4 mr-2" />
          Manage All
        </button>
        <button className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md text-sm">
          <heroIconsMap.HiPrinter className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default DocumentManagementBrief;