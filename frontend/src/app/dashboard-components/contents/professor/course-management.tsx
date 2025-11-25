import { useState, useMemo } from 'react';
import { heroIconsMap } from '@/public/icons';

// Types
type Course = {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  semester: string;
  schedule: {
    day: string;
    startTime: string;
    endTime: string;
    room: string;
  }[];
  capacity: number;
  enrolled: number;
  status: 'active' | 'inactive' | 'completed';
  syllabus?: string;
  materials: CourseMaterial[];
  announcements: Announcement[];
};

type CourseMaterial = {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'link' | 'document';
  url: string;
  uploadDate: string;
  size?: string;
};

type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  pinned: boolean;
};

type Student = {
  id: string;
  name: string;
  email: string;
  studentId: string;
  enrollmentDate: string;
  status: 'active' | 'dropped' | 'auditing';
};

export default function CourseManagement() {
  // Mock data
  const [courses, setCourses] = useState<Course[]>([
    {
      id: 'c1',
      code: 'CS301',
      name: 'Advanced Programming',
      description: 'Advanced concepts in programming including data structures, algorithms, and software design patterns.',
      credits: 4,
      semester: 'Fall 2024',
      schedule: [
        { day: 'Monday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
        { day: 'Wednesday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
        { day: 'Friday', startTime: '09:00', endTime: '10:30', room: 'Room 101' }
      ],
      capacity: 35,
      enrolled: 28,
      status: 'active',
      materials: [
        { id: 'm1', title: 'Course Syllabus', type: 'pdf', url: '/syllabus.pdf', uploadDate: '2024-08-15', size: '2.3 MB' },
        { id: 'm2', title: 'Introduction to OOP', type: 'pdf', url: '/oop-intro.pdf', uploadDate: '2024-08-20', size: '1.8 MB' },
        { id: 'm3', title: 'Data Structures Video', type: 'video', url: '/video1.mp4', uploadDate: '2024-08-25', size: '45 MB' }
      ],
      announcements: [
        { id: 'a1', title: 'Midterm Exam Schedule', content: 'The midterm exam will be held on November 15th, 2024.', date: '2024-10-20', priority: 'high', pinned: true },
        { id: 'a2', title: 'Assignment 3 Due Date', content: 'Assignment 3 is due on November 5th, 2024.', date: '2024-10-18', priority: 'medium', pinned: false }
      ]
    },
    {
      id: 'c2',
      code: 'CS201',
      name: 'Data Structures',
      description: 'Fundamental data structures and their applications in programming.',
      credits: 3,
      semester: 'Fall 2024',
      schedule: [
        { day: 'Tuesday', startTime: '14:00', endTime: '15:30', room: 'Room 205' },
        { day: 'Thursday', startTime: '14:00', endTime: '15:30', room: 'Room 205' }
      ],
      capacity: 40,
      enrolled: 35,
      status: 'active',
      materials: [
        { id: 'm4', title: 'Arrays and Linked Lists', type: 'pdf', url: '/arrays.pdf', uploadDate: '2024-08-22', size: '3.1 MB' },
        { id: 'm5', title: 'Trees and Graphs', type: 'pdf', url: '/trees.pdf', uploadDate: '2024-09-05', size: '2.8 MB' }
      ],
      announcements: [
        { id: 'a3', title: 'Lab Session Today', content: 'Don\'t forget about the lab session at 16:00.', date: '2024-10-22', priority: 'medium', pinned: false }
      ]
    }
  ]);

  const [students] = useState<Student[]>([
    { id: 's1', name: 'Alice Johnson', email: 'alice.johnson@studentflow.com', studentId: 'ST2023001', enrollmentDate: '2024-08-15', status: 'active' },
    { id: 's2', name: 'Bob Smith', email: 'bob.smith@studentflow.com', studentId: 'ST2023002', enrollmentDate: '2024-08-15', status: 'active' },
    { id: 's3', name: 'Charlie Brown', email: 'charlie.brown@studentflow.com', studentId: 'ST2023003', enrollmentDate: '2024-08-16', status: 'active' },
    { id: 's4', name: 'Diana Wilson', email: 'diana.wilson@studentflow.com', studentId: 'ST2023004', enrollmentDate: '2024-08-17', status: 'dropped' },
    { id: 's5', name: 'Eva Davis', email: 'eva.davis@studentflow.com', studentId: 'ST2023005', enrollmentDate: '2024-08-18', status: 'active' }
  ]);

  // State
  const [selectedCourse, setSelectedCourse] = useState<string>(courses[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'overview' | 'materials' | 'announcements' | 'students' | 'settings'>('overview');
  const [showAddMaterial, setShowAddMaterial] = useState(false);
  const [showAddAnnouncement, setShowAddAnnouncement] = useState(false);
  const [showEditCourse, setShowEditCourse] = useState(false);
  
  const [newMaterial, setNewMaterial] = useState<Partial<CourseMaterial>>({
    title: '',
    type: 'pdf',
    url: ''
  });

  const [newAnnouncement, setNewAnnouncement] = useState<Partial<Announcement>>({
    title: '',
    content: '',
    priority: 'medium',
    pinned: false
  });

  // Get current course
  const currentCourse = courses.find(course => course.id === selectedCourse);

  // Add material
  const addMaterial = () => {
    if (newMaterial.title && newMaterial.url && currentCourse) {
      const material: CourseMaterial = {
        id: `m${Date.now()}`,
        title: newMaterial.title,
        type: newMaterial.type || 'pdf',
        url: newMaterial.url,
        uploadDate: new Date().toISOString().split('T')[0],
        size: '1.2 MB' // Mock size
      };

      setCourses(prev => prev.map(course => 
        course.id === selectedCourse 
          ? { ...course, materials: [...course.materials, material] }
          : course
      ));

      setNewMaterial({ title: '', type: 'pdf', url: '' });
      setShowAddMaterial(false);
    }
  };

  // Add announcement
  const addAnnouncement = () => {
    if (newAnnouncement.title && newAnnouncement.content && currentCourse) {
      const announcement: Announcement = {
        id: `a${Date.now()}`,
        title: newAnnouncement.title,
        content: newAnnouncement.content,
        date: new Date().toISOString().split('T')[0],
        priority: newAnnouncement.priority || 'medium',
        pinned: newAnnouncement.pinned || false
      };

      setCourses(prev => prev.map(course => 
        course.id === selectedCourse 
          ? { ...course, announcements: [announcement, ...course.announcements] }
          : course
      ));

      setNewAnnouncement({ title: '', content: '', priority: 'medium', pinned: false });
      setShowAddAnnouncement(false);
    }
  };

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-900/20';
      case 'medium': return 'text-yellow-400 bg-yellow-900/20';
      case 'low': return 'text-green-400 bg-green-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  // Get material icon
  const getMaterialIcon = (type: string) => {
    switch (type) {
      case 'pdf': return heroIconsMap.HiDocumentText;
      case 'video': return heroIconsMap.HiVideoCamera;
      case 'link': return heroIconsMap.HiLink;
      default: return heroIconsMap.HiDocument;
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'HiHome' },
    { id: 'materials', name: 'Materials', icon: 'HiFolder' },
    { id: 'announcements', name: 'Announcements', icon: 'HiSpeakerWave' },
    { id: 'students', name: 'Students', icon: 'HiUserGroup' },
    { id: 'settings', name: 'Settings', icon: 'HiCog' }
  ];

  if (!currentCourse) {
    return (
      <div className="p-4">
        <div className="text-center text-gray-400">
          <p>No courses found. Please contact administration.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-white flex items-center">
          <heroIconsMap.HiAcademicCap className="w-7 h-7 mr-3 text-[#9C6FE4]" />
          Course Management
        </h1>
        <p className="text-gray-400">Manage your courses and course content</p>
      </div>

      {/* Course Selection */}
      <div className="mb-6 bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Current Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
              >
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-sm text-gray-400">
              <div>Enrolled: {currentCourse.enrolled}/{currentCourse.capacity}</div>
              <div>Status: <span className={`capitalize ${currentCourse.status === 'active' ? 'text-green-400' : 'text-gray-400'}`}>{currentCourse.status}</span></div>
            </div>
          </div>

          <div className="flex space-x-2">
            {tabs.map(tab => {
              const IconComponent = heroIconsMap[tab.icon as keyof typeof heroIconsMap];
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center ${
                    activeTab === tab.id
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
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Course Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{currentCourse.enrolled}</div>
                  <div className="text-xs text-gray-300">Enrolled Students</div>
                </div>
                <div className="bg-[#9C6FE4]/20 p-2.5 rounded-full">
                  <heroIconsMap.HiUserGroup className="w-6 h-6 text-[#9C6FE4]" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{currentCourse.materials.length}</div>
                  <div className="text-xs text-gray-300">Course Materials</div>
                </div>
                <div className="bg-blue-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiFolder className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{currentCourse.announcements.length}</div>
                  <div className="text-xs text-gray-300">Announcements</div>
                </div>
                <div className="bg-yellow-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiSpeakerWave className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{currentCourse.credits}</div>
                  <div className="text-xs text-gray-300">Credit Hours</div>
                </div>
                <div className="bg-green-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiAcademicCap className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Course Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Course Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Course Code:</span>
                  <span className="text-white">{currentCourse.code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Course Name:</span>
                  <span className="text-white">{currentCourse.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Semester:</span>
                  <span className="text-white">{currentCourse.semester}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Credits:</span>
                  <span className="text-white">{currentCourse.credits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Capacity:</span>
                  <span className="text-white">{currentCourse.capacity}</span>
                </div>
                <div className="pt-2">
                  <span className="text-gray-400">Description:</span>
                  <p className="text-white mt-1">{currentCourse.description}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Class Schedule</h3>
              <div className="space-y-3">
                {currentCourse.schedule.map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-[#35323b] rounded-md">
                    <div>
                      <div className="font-medium text-white">{schedule.day}</div>
                      <div className="text-sm text-gray-400">{schedule.room}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white">{schedule.startTime} - {schedule.endTime}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Announcements */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Recent Announcements</h3>
              <button 
                onClick={() => setActiveTab('announcements')}
                className="text-[#9C6FE4] hover:text-[#8959df] text-sm"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {currentCourse.announcements.slice(0, 3).map(announcement => (
                <div key={announcement.id} className="p-4 bg-[#35323b] rounded-md">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-white">{announcement.title}</h4>
                    <div className="flex items-center space-x-2">
                      {announcement.pinned && (
                        <heroIconsMap.HiBookmark className="w-4 h-4 text-yellow-400" />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(announcement.priority)}`}>
                        {announcement.priority}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-2">{announcement.content}</p>
                  <span className="text-xs text-gray-400">{new Date(announcement.date).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Materials Tab */}
      {activeTab === 'materials' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">Course Materials</h2>
            <button
              onClick={() => setShowAddMaterial(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center"
            >
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              Add Material
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentCourse.materials.map(material => {
              const IconComponent = getMaterialIcon(material.type);
              return (
                <div key={material.id} className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <IconComponent className="w-8 h-8 text-[#9C6FE4] mr-3" />
                      <div>
                        <h3 className="font-medium text-white">{material.title}</h3>
                        <p className="text-sm text-gray-400 capitalize">{material.type}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-gray-400 hover:text-white">
                        <heroIconsMap.HiArrowDownTray className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-red-400">
                        <heroIconsMap.HiTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Uploaded:</span>
                      <span className="text-white">{new Date(material.uploadDate).toLocaleDateString()}</span>
                    </div>
                    {material.size && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Size:</span>
                        <span className="text-white">{material.size}</span>
                      </div>
                    )}
                  </div>

                  <button className="w-full mt-4 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md text-sm transition-colors">
                    View Material
                  </button>
                </div>
              );
            })}
          </div>

          {/* Add Material Modal */}
          {showAddMaterial && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-md">
                <h3 className="text-lg font-medium text-white mb-4">Add Course Material</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                    <input
                      type="text"
                      value={newMaterial.title}
                      onChange={(e) => setNewMaterial(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                    <select
                      value={newMaterial.type}
                      onChange={(e) => setNewMaterial(prev => ({ ...prev, type: e.target.value as any }))}
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    >
                      <option value="pdf">PDF Document</option>
                      <option value="video">Video</option>
                      <option value="link">Web Link</option>
                      <option value="document">Document</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">File/URL</label>
                    <input
                      type="text"
                      value={newMaterial.url}
                      onChange={(e) => setNewMaterial(prev => ({ ...prev, url: e.target.value }))}
                      placeholder="Upload file or enter URL"
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setShowAddMaterial(false)}
                    className="flex-1 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addMaterial}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded"
                  >
                    Add Material
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Announcements Tab */}
      {activeTab === 'announcements' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">Course Announcements</h2>
            <button
              onClick={() => setShowAddAnnouncement(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center"
            >
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              New Announcement
            </button>
          </div>

          <div className="space-y-4">
            {currentCourse.announcements.map(announcement => (
              <div key={announcement.id} className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-medium text-white">{announcement.title}</h3>
                    {announcement.pinned && (
                      <heroIconsMap.HiBookmark className="w-5 h-5 text-yellow-400" />
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(announcement.priority)}`}>
                      {announcement.priority}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-white">
                      <heroIconsMap.HiPencil className="w-4 h-4" />
                    </button>
                    <button className="text-gray-400 hover:text-red-400">
                      <heroIconsMap.HiTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4">{announcement.content}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>Posted on {new Date(announcement.date).toLocaleDateString()}</span>
                  <div className="flex items-center space-x-4">
                    <button className="hover:text-white flex items-center">
                      <heroIconsMap.HiEye className="w-4 h-4 mr-1" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Announcement Modal */}
          {showAddAnnouncement && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-lg">
                <h3 className="text-lg font-medium text-white mb-4">Create Announcement</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                    <input
                      type="text"
                      value={newAnnouncement.title}
                      onChange={(e) => setNewAnnouncement(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Content</label>
                    <textarea
                      value={newAnnouncement.content}
                      onChange={(e) => setNewAnnouncement(prev => ({ ...prev, content: e.target.value }))}
                      rows={4}
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Priority</label>
                      <select
                        value={newAnnouncement.priority}
                        onChange={(e) => setNewAnnouncement(prev => ({ ...prev, priority: e.target.value as any }))}
                        className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div className="flex items-center">
                      <label className="flex items-center text-sm text-gray-300">
                        <input
                          type="checkbox"
                          checked={newAnnouncement.pinned}
                          onChange={(e) => setNewAnnouncement(prev => ({ ...prev, pinned: e.target.checked }))}
                          className="mr-2"
                        />
                        Pin Announcement
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setShowAddAnnouncement(false)}
                    className="flex-1 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addAnnouncement}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded"
                  >
                    Post Announcement
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Students Tab */}
      {activeTab === 'students' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">Enrolled Students</h2>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400">
                {students.filter(s => s.status === 'active').length} active students
              </span>
              <button className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md flex items-center">
                <heroIconsMap.HiArrowDownTray className="w-4 h-4 mr-2" />
                Export List
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-[#35323b]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Student ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Enrollment Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#35323b]">
                  {students.map(student => (
                    <tr key={student.id} className="hover:bg-[#35323b]/40">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-white">{student.name}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300">{student.studentId}</td>
                      <td className="px-6 py-4 text-sm text-gray-300">{student.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-300">
                        {new Date(student.enrollmentDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          student.status === 'active' ? 'bg-green-900/20 text-green-400' :
                          student.status === 'dropped' ? 'bg-red-900/20 text-red-400' :
                          'bg-yellow-900/20 text-yellow-400'
                        }`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button className="text-[#9C6FE4] hover:text-[#8959df] text-sm">
                            View Grades
                          </button>
                          <button className="text-gray-400 hover:text-white">
                            <heroIconsMap.HiEnvelope className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <h2 className="text-lg font-medium text-white">Course Settings</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">General Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-white">Allow Student Enrollment</span>
                    <p className="text-xs text-gray-400">Students can self-enroll in this course</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-white">Email Notifications</span>
                    <p className="text-xs text-gray-400">Send notifications for course activities</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-white">Discussion Forum</span>
                    <p className="text-xs text-gray-400">Enable course discussion forum</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-white mb-4">Course Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setShowEditCourse(true)}
                  className="w-full px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md flex items-center justify-center"
                >
                  <heroIconsMap.HiPencil className="w-4 h-4 mr-2" />
                  Edit Course Details
                </button>
                
                <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md flex items-center justify-center">
                  <heroIconsMap.HiArrowDownTray className="w-4 h-4 mr-2" />
                  Export Course Data
                </button>
                
                <button className="w-full px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md flex items-center justify-center">
                  <heroIconsMap.HiArchiveBox className="w-4 h-4 mr-2" />
                  Archive Course
                </button>
                
                <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md flex items-center justify-center">
                  <heroIconsMap.HiTrash className="w-4 h-4 mr-2" />
                  Delete Course
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}