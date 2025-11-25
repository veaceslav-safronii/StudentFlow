import { useState, useMemo } from 'react';
import { heroIconsMap } from '@/public/icons';

// Types
type Certificate = {
  id: string;
  studentId: string;
  studentName: string;
  email: string;
  certificateType: 'graduation' | 'enrollment' | 'transcript' | 'completion' | 'honor_roll' | 'custom';
  title: string;
  courseName?: string;
  courseCode?: string;
  grade?: string;
  gpa?: number;
  graduationDate?: string;
  issueDate: string;
  status: 'draft' | 'pending_approval' | 'approved' | 'issued' | 'rejected';
  template: string;
  signedBy?: string;
  serialNumber?: string;
  notes?: string;
  urgency: 'low' | 'medium' | 'high';
  requestedBy: string;
  requestDate: string;
};

type CertificateTemplate = {
  id: string;
  name: string;
  type: 'graduation' | 'enrollment' | 'transcript' | 'completion' | 'honor_roll' | 'custom';
  description: string;
  isActive: boolean;
  lastModified: string;
};

export default function CertificateManagement() {
  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: 'cert001',
      studentId: 'ST2024001',
      studentName: 'Alice Johnson',
      email: 'alice.johnson@studentflow.com',
      certificateType: 'graduation',
      title: 'Bachelor of Science in Computer Science',
      grade: 'Magna Cum Laude',
      gpa: 3.8,
      graduationDate: '2024-06-15',
      issueDate: '2024-06-20',
      status: 'approved',
      template: 'graduation_template_1',
      signedBy: 'Dr. John Smith',
      serialNumber: 'GC2024001',
      urgency: 'medium',
      requestedBy: 'Student',
      requestDate: '2024-06-01'
    },
    {
      id: 'cert002',
      studentId: 'ST2024002',
      studentName: 'Bob Smith',
      email: 'bob.smith@studentflow.com',
      certificateType: 'enrollment',
      title: 'Certificate of Current Enrollment',
      courseName: 'Advanced Programming',
      courseCode: 'CS301',
      issueDate: '2024-10-28',
      status: 'pending_approval',
      template: 'enrollment_template_1',
      urgency: 'high',
      requestedBy: 'Student',
      requestDate: '2024-10-25',
      notes: 'Needed for visa application - urgent'
    },
    {
      id: 'cert003',
      studentId: 'ST2024003',
      studentName: 'Charlie Brown',
      email: 'charlie.brown@studentflow.com',
      certificateType: 'transcript',
      title: 'Official Academic Transcript',
      gpa: 3.6,
      issueDate: '2024-10-27',
      status: 'issued',
      template: 'transcript_template_1',
      signedBy: 'Registrar Office',
      serialNumber: 'TR2024003',
      urgency: 'low',
      requestedBy: 'Parent',
      requestDate: '2024-10-20'
    },
    {
      id: 'cert004',
      studentId: 'ST2024004',
      studentName: 'Diana Wilson',
      email: 'diana.wilson@studentflow.com',
      certificateType: 'completion',
      title: 'Course Completion Certificate',
      courseName: 'Data Structures',
      courseCode: 'CS201',
      grade: 'A',
      issueDate: '2024-10-26',
      status: 'draft',
      template: 'completion_template_1',
      urgency: 'medium',
      requestedBy: 'Student',
      requestDate: '2024-10-24'
    }
  ]);

  const [templates] = useState<CertificateTemplate[]>([
    {
      id: 'graduation_template_1',
      name: 'Standard Graduation Certificate',
      type: 'graduation',
      description: 'Official graduation certificate with university seal',
      isActive: true,
      lastModified: '2024-08-15'
    },
    {
      id: 'enrollment_template_1',
      name: 'Current Enrollment Certificate',
      type: 'enrollment',
      description: 'Certificate confirming current student status',
      isActive: true,
      lastModified: '2024-09-01'
    },
    {
      id: 'transcript_template_1',
      name: 'Official Transcript',
      type: 'transcript',
      description: 'Complete academic record transcript',
      isActive: true,
      lastModified: '2024-08-20'
    }
  ]);

  // State
  const [selectedView, setSelectedView] = useState<'certificates' | 'templates' | 'analytics'>('certificates');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddCertificate, setShowAddCertificate] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  const [newCertificate, setNewCertificate] = useState<Partial<Certificate>>({
    certificateType: 'enrollment',
    urgency: 'medium',
    status: 'draft'
  });

  // Filtered certificates
  const filteredCertificates = useMemo(() => {
    return certificates.filter(cert => {
      const matchesStatus = statusFilter === 'all' || cert.status === statusFilter;
      const matchesType = typeFilter === 'all' || cert.certificateType === typeFilter;
      const matchesUrgency = urgencyFilter === 'all' || cert.urgency === urgencyFilter;
      const matchesSearch = searchTerm === '' || 
        cert.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.title.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesStatus && matchesType && matchesUrgency && matchesSearch;
    });
  }, [certificates, statusFilter, typeFilter, urgencyFilter, searchTerm]);

  // Analytics
  const analytics = useMemo(() => {
    const total = certificates.length;
    const pending = certificates.filter(c => c.status === 'pending_approval').length;
    const issued = certificates.filter(c => c.status === 'issued').length;
    const urgent = certificates.filter(c => c.urgency === 'high' && c.status !== 'issued').length;
    
    const byType = certificates.reduce((acc, cert) => {
      acc[cert.certificateType] = (acc[cert.certificateType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return { total, pending, issued, urgent, byType };
  }, [certificates]);

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'text-gray-400 bg-gray-900/20';
      case 'pending_approval': return 'text-yellow-400 bg-yellow-900/20';
      case 'approved': return 'text-blue-400 bg-blue-900/20';
      case 'issued': return 'text-green-400 bg-green-900/20';
      case 'rejected': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  // Get urgency color
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  // Get certificate type icon
  const getCertificateIcon = (type: string) => {
    switch (type) {
      case 'graduation': return heroIconsMap.HiAcademicCap;
      case 'enrollment': return heroIconsMap.HiIdentification;
      case 'transcript': return heroIconsMap.HiDocumentText;
      case 'completion': return heroIconsMap.HiTrophy;
      case 'honor_roll': return heroIconsMap.HiStar;
      default: return heroIconsMap.HiDocument;
    }
  };

  // Update certificate status
  const updateCertificateStatus = (id: string, status: Certificate['status']) => {
    setCertificates(prev => 
      prev.map(cert => 
        cert.id === id 
          ? { ...cert, status, ...(status === 'issued' ? { issueDate: new Date().toISOString().split('T')[0] } : {}) }
          : cert
      )
    );
  };

  // Add new certificate
  const addCertificate = () => {
    if (newCertificate.studentName && newCertificate.title) {
      const certificate: Certificate = {
        id: `cert${Date.now()}`,
        studentId: newCertificate.studentId || `ST${Date.now()}`,
        studentName: newCertificate.studentName,
        email: newCertificate.email || '',
        certificateType: newCertificate.certificateType || 'enrollment',
        title: newCertificate.title,
        courseName: newCertificate.courseName,
        courseCode: newCertificate.courseCode,
        grade: newCertificate.grade,
        gpa: newCertificate.gpa,
        graduationDate: newCertificate.graduationDate,
        issueDate: new Date().toISOString().split('T')[0],
        status: 'draft',
        template: `${newCertificate.certificateType}_template_1`,
        urgency: newCertificate.urgency || 'medium',
        requestedBy: 'Secretary',
        requestDate: new Date().toISOString().split('T')[0],
        notes: newCertificate.notes
      };

      setCertificates(prev => [certificate, ...prev]);
      setNewCertificate({ certificateType: 'enrollment', urgency: 'medium', status: 'draft' });
      setShowAddCertificate(false);
    }
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-white flex items-center">
          <heroIconsMap.HiDocumentCheck className="w-7 h-7 mr-3 text-[#9C6FE4]" />
          Certificate Management
        </h1>
        <p className="text-gray-400">Manage student certificates and official documents</p>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6 bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex space-x-2">
            {[
              { id: 'certificates', name: 'Certificates', icon: 'HiDocumentCheck' },
              { id: 'templates', name: 'Templates', icon: 'HiDocumentDuplicate' },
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

          {selectedView === 'certificates' && (
            <button
              onClick={() => setShowAddCertificate(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center"
            >
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              New Certificate
            </button>
          )}
        </div>
      </div>

      {/* Certificates View */}
      {selectedView === 'certificates' && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.total}</div>
                  <div className="text-xs text-gray-300">Total Certificates</div>
                </div>
                <div className="bg-[#9C6FE4]/20 p-2.5 rounded-full">
                  <heroIconsMap.HiDocumentCheck className="w-6 h-6 text-[#9C6FE4]" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.pending}</div>
                  <div className="text-xs text-gray-300">Pending Approval</div>
                </div>
                <div className="bg-yellow-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiClock className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.issued}</div>
                  <div className="text-xs text-gray-300">Issued</div>
                </div>
                <div className="bg-green-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiCheckCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{analytics.urgent}</div>
                  <div className="text-xs text-gray-300">Urgent Requests</div>
                </div>
                <div className="bg-red-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiExclamationTriangle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <input
                  type="text"
                  placeholder="Search certificates..."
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
                  <option value="draft">Draft</option>
                  <option value="pending_approval">Pending Approval</option>
                  <option value="approved">Approved</option>
                  <option value="issued">Issued</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                >
                  <option value="all">All Types</option>
                  <option value="graduation">Graduation</option>
                  <option value="enrollment">Enrollment</option>
                  <option value="transcript">Transcript</option>
                  <option value="completion">Completion</option>
                  <option value="honor_roll">Honor Roll</option>
                </select>
              </div>

              <div>
                <select
                  value={urgencyFilter}
                  onChange={(e) => setUrgencyFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                >
                  <option value="all">All Urgency</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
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

          {/* Certificates List */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-[#35323b]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Certificate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Urgency</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Request Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#35323b]">
                  {filteredCertificates.map(certificate => {
                    const IconComponent = getCertificateIcon(certificate.certificateType);
                    return (
                      <tr key={certificate.id} className="hover:bg-[#35323b]/40">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <IconComponent className="w-5 h-5 text-[#9C6FE4] mr-3" />
                            <div>
                              <div className="text-sm font-medium text-white">{certificate.title}</div>
                              {certificate.courseName && (
                                <div className="text-xs text-gray-400">{certificate.courseCode} - {certificate.courseName}</div>
                              )}
                              {certificate.serialNumber && (
                                <div className="text-xs text-gray-500">#{certificate.serialNumber}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-white">{certificate.studentName}</div>
                            <div className="text-xs text-gray-400">{certificate.studentId}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-300 capitalize">
                            {certificate.certificateType.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(certificate.status)}`}>
                            {certificate.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className={`w-2 h-2 rounded-full mr-2 ${getUrgencyColor(certificate.urgency)}`}></div>
                            <span className={`text-sm ${getUrgencyColor(certificate.urgency)}`}>
                              {certificate.urgency}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {new Date(certificate.requestDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => setSelectedCertificate(certificate)}
                              className="text-[#9C6FE4] hover:text-[#8959df] text-sm"
                            >
                              <heroIconsMap.HiEye className="w-4 h-4" />
                            </button>
                            
                            {certificate.status === 'pending_approval' && (
                              <>
                                <button 
                                  onClick={() => updateCertificateStatus(certificate.id, 'approved')}
                                  className="text-green-400 hover:text-green-300 text-sm"
                                >
                                  <heroIconsMap.HiCheckCircle className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => updateCertificateStatus(certificate.id, 'rejected')}
                                  className="text-red-400 hover:text-red-300 text-sm"
                                >
                                  <heroIconsMap.HiXCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
                            
                            {certificate.status === 'approved' && (
                              <button 
                                onClick={() => updateCertificateStatus(certificate.id, 'issued')}
                                className="text-blue-400 hover:text-blue-300 text-sm"
                              >
                                <heroIconsMap.HiDocumentArrowUp className="w-4 h-4" />
                              </button>
                            )}
                            
                            <button className="text-gray-400 hover:text-white text-sm">
                              <heroIconsMap.HiPrinter className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Templates View */}
      {selectedView === 'templates' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">Certificate Templates</h2>
            <button className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center">
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              New Template
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map(template => (
              <div key={template.id} className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <heroIconsMap.HiDocumentDuplicate className="w-6 h-6 text-[#9C6FE4] mr-3" />
                    <div>
                      <h3 className="font-medium text-white">{template.name}</h3>
                      <p className="text-sm text-gray-400 capitalize">{template.type.replace('_', ' ')}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    template.isActive ? 'bg-green-900/20 text-green-400' : 'bg-gray-900/20 text-gray-400'
                  }`}>
                    {template.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <p className="text-gray-300 text-sm mb-4">{template.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <span>Modified: {new Date(template.lastModified).toLocaleDateString()}</span>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                    Preview
                  </button>
                  <button className="flex-1 px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                    Edit
                  </button>
                  <button className="px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                    <heroIconsMap.HiEllipsisVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analytics View */}
      {selectedView === 'analytics' && (
        <div className="space-y-6">
          <h2 className="text-lg font-medium text-white">Certificate Analytics</h2>
          
          {/* Certificate Type Distribution */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-medium text-white mb-4">Certificates by Type</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {Object.entries(analytics.byType).map(([type, count]) => {
                const IconComponent = getCertificateIcon(type);
                return (
                  <div key={type} className="text-center p-4 bg-[#35323b] rounded-md">
                    <IconComponent className="w-8 h-8 text-[#9C6FE4] mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{count}</div>
                    <div className="text-xs text-gray-400 capitalize">{type.replace('_', ' ')}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Monthly Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Processing Time</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Average Processing Time</span>
                  <span className="text-white font-medium">2.3 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Fastest Processing</span>
                  <span className="text-green-400 font-medium">0.5 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Slowest Processing</span>
                  <span className="text-red-400 font-medium">7.2 days</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Quality Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Approval Rate</span>
                  <span className="text-green-400 font-medium">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Rejection Rate</span>
                  <span className="text-red-400 font-medium">5.8%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Reprint Requests</span>
                  <span className="text-yellow-400 font-medium">2.1%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Certificate Modal */}
      {showAddCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-medium text-white mb-4">Create New Certificate</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Student Name</label>
                <input
                  type="text"
                  value={newCertificate.studentName || ''}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, studentName: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Student ID</label>
                <input
                  type="text"
                  value={newCertificate.studentId || ''}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, studentId: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Certificate Type</label>
                <select
                  value={newCertificate.certificateType}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, certificateType: e.target.value as any }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                >
                  <option value="enrollment">Enrollment Certificate</option>
                  <option value="graduation">Graduation Certificate</option>
                  <option value="transcript">Official Transcript</option>
                  <option value="completion">Course Completion</option>
                  <option value="honor_roll">Honor Roll</option>
                  <option value="custom">Custom Certificate</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Urgency</label>
                <select
                  value={newCertificate.urgency}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, urgency: e.target.value as any }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-1">Certificate Title</label>
                <input
                  type="text"
                  value={newCertificate.title || ''}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Course Name (if applicable)</label>
                <input
                  type="text"
                  value={newCertificate.courseName || ''}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, courseName: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Course Code (if applicable)</label>
                <input
                  type="text"
                  value={newCertificate.courseCode || ''}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, courseCode: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-1">Notes</label>
                <textarea
                  value={newCertificate.notes || ''}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowAddCertificate(false)}
                className="flex-1 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded"
              >
                Cancel
              </button>
              <button
                onClick={addCertificate}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded"
              >
                Create Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Details Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Certificate Details</h3>
              <button 
                onClick={() => setSelectedCertificate(null)}
                className="text-gray-400 hover:text-white"
              >
                <heroIconsMap.HiXMark className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-[#35323b] p-4 rounded-md">
                <h4 className="font-medium text-white mb-2">{selectedCertificate.title}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Student:</span>
                    <span className="text-white ml-2">{selectedCertificate.studentName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Student ID:</span>
                    <span className="text-white ml-2">{selectedCertificate.studentId}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Type:</span>
                    <span className="text-white ml-2 capitalize">{selectedCertificate.certificateType.replace('_', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Status:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(selectedCertificate.status)}`}>
                      {selectedCertificate.status.replace('_', ' ')}
                    </span>
                  </div>
                  {selectedCertificate.grade && (
                    <div>
                      <span className="text-gray-400">Grade:</span>
                      <span className="text-white ml-2">{selectedCertificate.grade}</span>
                    </div>
                  )}
                  {selectedCertificate.gpa && (
                    <div>
                      <span className="text-gray-400">GPA:</span>
                      <span className="text-white ml-2">{selectedCertificate.gpa}</span>
                    </div>
                  )}
                </div>
              </div>

              {selectedCertificate.notes && (
                <div className="bg-[#35323b] p-4 rounded-md">
                  <h5 className="font-medium text-white mb-2">Notes</h5>
                  <p className="text-gray-300 text-sm">{selectedCertificate.notes}</p>
                </div>
              )}

              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded">
                  Edit Certificate
                </button>
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded">
                  Print Certificate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}