import { useState } from 'react';
import { heroIconsMap, tablerIconMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';

type Certificate = {
  id: string;
  name: string;
  description: string;
  requestDate: string;
  status: 'pending' | 'processing' | 'ready' | 'delivered';
  estimatedTime?: string;
  readyDate?: string;
  deliveryDate?: string;
  deliveryMethod?: 'email' | 'physical' | 'both';
};

type CertificateOption = {
  id: string;
  name: string;
  description: string;
  processingTime: string;
  fee?: string;
  requiresApproval?: boolean;
};

// Available certificate types
const certificateOptions: CertificateOption[] = [
  {
    id: 'cert-1',
    name: 'Enrollment Certificate',
    description: 'Official document confirming your student status and enrollment period.',
    processingTime: '2-3 business days',
  },
  {
    id: 'cert-2',
    name: 'Academic Transcript',
    description: 'Official record of your academic achievements, including courses and grades.',
    processingTime: '3-5 business days',
  },
  {
    id: 'cert-3',
    name: 'Degree Certificate',
    description: 'Official document confirming your degree completion.',
    processingTime: '7-10 business days',
    requiresApproval: true,
  },
  {
    id: 'cert-4',
    name: 'GPA Certificate',
    description: 'Official document stating your current grade point average.',
    processingTime: '2-3 business days',
  },
  {
    id: 'cert-5',
    name: 'Certificate of Completion',
    description: 'Confirms completion of a specific course or program.',
    processingTime: '3-5 business days',
  },
  {
    id: 'cert-6',
    name: 'Student ID Replacement',
    description: 'Request a replacement for lost or damaged student ID card.',
    processingTime: '5-7 business days',
    fee: '15 EUR',
  },
];

// Sample certificate request history
const certificateHistory: Certificate[] = [
  {
    id: 'req-1',
    name: 'Enrollment Certificate',
    description: 'Official document confirming your student status for Spring 2024.',
    requestDate: '2024-02-15',
    status: 'delivered',
    estimatedTime: '2-3 business days',
    readyDate: '2024-02-17',
    deliveryDate: '2024-02-17',
    deliveryMethod: 'email',
  },
  {
    id: 'req-2',
    name: 'Academic Transcript',
    description: 'Official record of courses and grades for scholarship application.',
    requestDate: '2024-03-10',
    status: 'delivered',
    estimatedTime: '3-5 business days',
    readyDate: '2024-03-14',
    deliveryDate: '2024-03-15',
    deliveryMethod: 'both',
  },
  {
    id: 'req-3',
    name: 'GPA Certificate',
    description: 'For internship application at Design Studio Inc.',
    requestDate: '2024-04-20',
    status: 'ready',
    estimatedTime: '2-3 business days',
    readyDate: '2024-04-22',
    deliveryMethod: 'physical',
  },
  {
    id: 'req-4',
    name: 'Enrollment Certificate',
    description: 'For visa application purposes.',
    requestDate: '2024-05-05',
    status: 'processing',
    estimatedTime: '2-3 business days',
    deliveryMethod: 'both',
  },
  {
    id: 'req-5',
    name: 'Certificate of Completion',
    description: 'For Web Design Advanced course completion.',
    requestDate: '2024-05-18',
    status: 'pending',
    estimatedTime: '3-5 business days',
    deliveryMethod: 'email',
  },
];

export default function Certificates() {
  const CertificateIconComponent = heroIconsMap["HiAcademicCap"];
  const EnvelopeIconComponent = heroIconsMap["HiEnvelope"];
  const DocumentCheckIconComponent = heroIconsMap["HiDocumentCheck"];
  const ClockIconComponent = heroIconsMap["HiClock"];
  const ExclamationIconComponent = heroIconsMap["HiExclamationCircle"];
  const CheckCircleIconComponent = heroIconsMap["HiCheckCircle"];
  const ArrowPathIconComponent = heroIconsMap["HiArrowPath"];
  const DocumentTextIconComponent = heroIconsMap["HiDocumentText"];
  const PlusIconComponent = heroIconsMap["HiPlus"];
  
  const [activeTab, setActiveTab] = useState<'requests' | 'history'>('requests');
  const [selectedCertificate, setSelectedCertificate] = useState<string>('');
  const [requestPurpose, setRequestPurpose] = useState<string>('');
  const [deliveryMethod, setDeliveryMethod] = useState<'email' | 'physical' | 'both'>('email');
  const [showRequestForm, setShowRequestForm] = useState<boolean>(false);
  const [requestSubmitted, setRequestSubmitted] = useState<boolean>(false);
  
  const handleRequestSubmit = () => {
    // Here you would handle the actual submission to the backend
    setRequestSubmitted(true);
    setTimeout(() => {
      setRequestSubmitted(false);
      setShowRequestForm(false);
      setSelectedCertificate('');
      setRequestPurpose('');
      setDeliveryMethod('email');
    }, 3000);
  };
  
  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending':
        return <ExclamationIconComponent className="w-5 h-5 text-gray-400" />;
      case 'processing':
        return <ArrowPathIconComponent className="w-5 h-5 text-blue-400 animate-spin" />;
      case 'ready':
        return <CheckCircleIconComponent className="w-5 h-5 text-yellow-400" />;
      case 'delivered':
        return <DocumentCheckIconComponent className="w-5 h-5 text-green-400" />;
      default:
        return <DocumentTextIconComponent className="w-5 h-5 text-gray-400" />;
    }
  };
  
  const getStatusText = (status: string) => {
    switch(status) {
      case 'pending':
        return 'Request is pending approval';
      case 'processing':
        return 'Your request is being processed';
      case 'ready':
        return 'Document is ready for pickup/delivery';
      case 'delivered':
        return 'Document has been delivered';
      default:
        return 'Unknown status';
    }
  };
  
  const getStatusClass = (status: string) => {
    switch(status) {
      case 'pending':
        return 'bg-gray-600';
      case 'processing':
        return 'bg-blue-600';
      case 'ready':
        return 'bg-yellow-600';
      case 'delivered':
        return 'bg-green-600';
      default:
        return 'bg-gray-700';
    }
  };
  
  return (
    <div className="flex flex-col gap-6 mx-8 text-white">
      <SectionHeader
        icon={CertificateIconComponent}
        title="Certificates & Documents"
      />
      
      {/* Tabs for navigation */}
      <div className="flex border-b border-[#4a4754]">
        <button
          className={`py-2 px-4 font-medium ${activeTab === 'requests' 
            ? 'border-b-2 border-white' 
            : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('requests')}
        >
          Request Documents
        </button>
        <button
          className={`py-2 px-4 font-medium ${activeTab === 'history' 
            ? 'border-b-2 border-white' 
            : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('history')}
        >
          Request History
        </button>
      </div>
      
      {activeTab === 'requests' ? (
        <div className="flex flex-col gap-6">
          {/* Information Card */}
          <div className="bg-[#26232C] p-6 rounded-md">
            <h3 className="text-lg font-medium mb-2">Request Official Documents</h3>
            <p className="text-sm text-gray-400">
              Request official documents and certificates from the administrative office. 
              Please allow for the indicated processing time for each document type.
            </p>
          </div>
          
          {showRequestForm ? (
            /* Request Form */
            <div className="bg-[#26232C] p-6 rounded-md">
              {requestSubmitted ? (
                <div className="flex flex-col items-center py-6">
                  <CheckCircleIconComponent className="w-12 h-12 text-green-500 mb-4" />
                  <h3 className="text-lg font-medium mb-2">Request Submitted!</h3>
                  <p className="text-center text-gray-400 mb-4">
                    Your request has been successfully submitted and will be processed shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium">New Document Request</h3>
                    <button
                      onClick={() => setShowRequestForm(false)}
                      className="text-gray-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-[#2f2b36] p-4 rounded-md">
                      <h4 className="font-medium mb-2">{certificateOptions.find(o => o.id === selectedCertificate)?.name}</h4>
                      <p className="text-sm text-gray-400">{certificateOptions.find(o => o.id === selectedCertificate)?.description}</p>
                      <div className="flex gap-2 mt-2">
                        <ClockIconComponent className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-400">
                          Processing time: {certificateOptions.find(o => o.id === selectedCertificate)?.processingTime}
                        </span>
                      </div>
                      {certificateOptions.find(o => o.id === selectedCertificate)?.fee && (
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs text-yellow-400">
                            Fee: {certificateOptions.find(o => o.id === selectedCertificate)?.fee}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Purpose of Request
                      </label>
                      <textarea
                        className="w-full bg-[#2f2b36] rounded-md p-3 text-sm"
                        rows={3}
                        placeholder="Please specify why you need this document..."
                        value={requestPurpose}
                        onChange={(e) => setRequestPurpose(e.target.value)}
                      ></textarea>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Delivery Method
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <button
                          className={`p-3 rounded-md text-center ${
                            deliveryMethod === 'email' ? 'bg-blue-600' : 'bg-[#2f2b36] hover:bg-[#3f3b46]'
                          }`}
                          onClick={() => setDeliveryMethod('email')}
                        >
                          <EnvelopeIconComponent className="w-5 h-5 mx-auto mb-1" />
                          <span className="text-sm">Email</span>
                        </button>
                        <button
                          className={`p-3 rounded-md text-center ${
                            deliveryMethod === 'physical' ? 'bg-blue-600' : 'bg-[#2f2b36] hover:bg-[#3f3b46]'
                          }`}
                          onClick={() => setDeliveryMethod('physical')}
                        >
                          <DocumentTextIconComponent className="w-5 h-5 mx-auto mb-1" />
                          <span className="text-sm">Physical</span>
                        </button>
                        <button
                          className={`p-3 rounded-md text-center ${
                            deliveryMethod === 'both' ? 'bg-blue-600' : 'bg-[#2f2b36] hover:bg-[#3f3b46]'
                          }`}
                          onClick={() => setDeliveryMethod('both')}
                        >
                          <DocumentCheckIconComponent className="w-5 h-5 mx-auto mb-1" />
                          <span className="text-sm">Both</span>
                        </button>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <button
                        onClick={handleRequestSubmit}
                        disabled={!requestPurpose}
                        className={`w-full py-2.5 rounded-md ${
                          requestPurpose 
                            ? 'bg-blue-600 hover:bg-blue-700' 
                            : 'bg-[#3f3b46] cursor-not-allowed'
                        }`}
                      >
                        Submit Request
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            /* Certificate Options Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificateOptions.map((cert) => (
                <div key={cert.id} className="bg-[#26232C] p-6 rounded-md hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-md font-medium mb-2">{cert.name}</h3>
                      <p className="text-sm text-gray-400 mb-4">{cert.description}</p>
                    </div>
                    {cert.requiresApproval && (
                      <span className="bg-yellow-600 text-xs py-1 px-2 rounded-md">
                        Requires Approval
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center text-sm text-gray-400">
                      <ClockIconComponent className="w-4 h-4 mr-1" />
                      <span>{cert.processingTime}</span>
                    </div>
                    {cert.fee && (
                      <span className="text-sm text-yellow-400">{cert.fee}</span>
                    )}
                  </div>
                  
                  <button
                    className="w-full mt-4 py-2 bg-[#35323b] hover:bg-[#45424b] rounded-md flex items-center justify-center gap-2"
                    onClick={() => {
                      setSelectedCertificate(cert.id);
                      setShowRequestForm(true);
                    }}
                  >
                    <PlusIconComponent className="w-4 h-4" />
                    <span>Request</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Request History */}
          <div className="bg-[#26232C] p-6 rounded-md">
            <h3 className="text-lg font-medium mb-4">Your Document Requests</h3>
            {certificateHistory.length > 0 ? (
              <div className="space-y-4">
                {certificateHistory.map((request) => (
                  <div key={request.id} className="border border-[#4a4754] rounded-md p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-full ${getStatusClass(request.status)}`}>
                          {getStatusIcon(request.status)}
                        </div>
                        <div>
                          <h4 className="font-medium">{request.name}</h4>
                          <p className="text-sm text-gray-400 mt-1">{request.description}</p>
                          <div className="flex gap-4 mt-2">
                            <div className="text-xs text-gray-400">
                              Requested: {new Date(request.requestDate).toLocaleDateString()}
                            </div>
                            {request.readyDate && (
                              <div className="text-xs text-gray-400">
                                Ready: {new Date(request.readyDate).toLocaleDateString()}
                              </div>
                            )}
                            {request.deliveryDate && (
                              <div className="text-xs text-gray-400">
                                Delivered: {new Date(request.deliveryDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs font-medium py-1 px-3 rounded-md text-white ${getStatusClass(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-[#4a4754] text-sm flex flex-wrap gap-x-6 gap-y-2">
                      <div className="flex items-center">
                        <ClockIconComponent className="w-4 h-4 mr-1 text-gray-400" />
                        <span className="text-gray-400">
                          {getStatusText(request.status)}
                        </span>
                      </div>
                      
                      {request.deliveryMethod && (
                        <div className="flex items-center">
                          {request.deliveryMethod === 'email' ? (
                            <EnvelopeIconComponent className="w-4 h-4 mr-1 text-gray-400" />
                          ) : request.deliveryMethod === 'physical' ? (
                            <DocumentTextIconComponent className="w-4 h-4 mr-1 text-gray-400" />
                          ) : (
                            <DocumentCheckIconComponent className="w-4 h-4 mr-1 text-gray-400" />
                          )}
                          <span className="text-gray-400">
                            {request.deliveryMethod === 'email' ? 'Email Delivery' : 
                             request.deliveryMethod === 'physical' ? 'Physical Pickup' : 
                             'Email & Physical Copy'}
                          </span>
                        </div>
                      )}
                      
                      {request.status === 'ready' && (
                        <div className="ml-auto">
                          <button className="bg-yellow-600 hover:bg-yellow-700 text-white py-1 px-3 rounded-md text-xs">
                            Download / View Details
                          </button>
                        </div>
                      )}
                      
                      {request.status === 'delivered' && request.deliveryMethod.includes('email') && (
                        <div className="ml-auto">
                          <button className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded-md text-xs">
                            Download Document
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-400 py-8">
                You haven't requested any documents yet.
              </p>
            )}
          </div>
          
          {/* Additional Information */}
          <div className="bg-[#26232C] p-6 rounded-md">
            <h3 className="text-lg font-medium mb-2">Need Help?</h3>
            <p className="text-sm text-gray-400 mb-4">
              If you have any questions about your document requests or need special documents 
              not listed in our form, please contact the administrative office directly.
            </p>
            <div className="bg-[#2f2b36] p-4 rounded-md text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-medium">Academic Secretariat</p>
                  <p className="text-gray-400">Monday - Friday, 9:00 - 16:00</p>
                  <p className="text-gray-400">Room 103, Administration Building</p>
                </div>
                <div>
                  <p className="font-medium">Contact Information</p>
                  <p className="text-gray-400">Email: secretariat@university.edu</p>
                  <p className="text-gray-400">Phone: +40 123 456 789</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}