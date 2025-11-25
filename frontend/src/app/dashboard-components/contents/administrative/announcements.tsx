import { useState, useMemo } from 'react';
import { heroIconsMap, tablerIconMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';

type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'academic' | 'administrative' | 'events' | 'deadlines' | 'general';
  priority: 'high' | 'medium' | 'low';
  hasRead: boolean;
};

const announcements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Final Exam Schedule Update',
    content: 'The final exam schedule for the Spring 2024 semester has been updated. Please check the revised schedule on your student portal to confirm your exam dates and times. For any conflicts, please contact the academic office by June 1, 2024.',
    date: '2024-05-20',
    category: 'academic',
    priority: 'high',
    hasRead: false,
  },
  {
    id: 'ann-2',
    title: 'Campus Maintenance: Library Closure',
    content: 'The main library will be closed for renovations from June 5-10, 2024. During this period, the digital library resources will remain accessible, and a temporary study space will be available in the Student Center, Room 201.',
    date: '2024-05-18',
    category: 'administrative',
    priority: 'medium',
    hasRead: true,
  },
  {
    id: 'ann-3',
    title: 'Summer Internship Opportunities',
    content: 'The Career Development Center has published a list of summer internship opportunities for Design and Digital Media students. Application deadlines vary, with most closing by June 15. Visit the Career Portal for more details and application instructions.',
    date: '2024-05-15',
    category: 'general',
    priority: 'medium',
    hasRead: false,
  },
  {
    id: 'ann-4',
    title: 'Academic Calendar 2024-2025 Released',
    content: 'The academic calendar for the 2024-2025 academic year has been published. Please note important dates such as semester start and end dates, holidays, and registration deadlines. The fall semester will begin on September 15, 2024.',
    date: '2024-05-10',
    category: 'academic',
    priority: 'medium',
    hasRead: true,
  },
  {
    id: 'ann-5',
    title: 'Tuition Payment Deadline Reminder',
    content: 'This is a reminder that the deadline for the final tuition installment for Spring 2024 is May 30, 2024. Late payments will incur a penalty fee. Please contact the financial office if you require assistance or special arrangements.',
    date: '2024-05-08',
    category: 'deadlines',
    priority: 'high',
    hasRead: false,
  },
  {
    id: 'ann-6',
    title: 'Design Exhibition: Student Showcase',
    content: 'The annual student design exhibition will take place from June 20-25 in the University Gallery. All design students are invited to submit their work for consideration by June 5. Selected works will be featured in the exhibition catalog.',
    date: '2024-05-05',
    category: 'events',
    priority: 'low',
    hasRead: true,
  },
  {
    id: 'ann-7',
    title: 'Software License Updates for Students',
    content: 'The university has renewed licenses for Adobe Creative Cloud, Autodesk Suite, and other design software for the upcoming academic year. Students can access these tools at no additional cost through their university accounts starting June 1.',
    date: '2024-05-03',
    category: 'administrative',
    priority: 'medium',
    hasRead: true,
  },
  {
    id: 'ann-8',
    title: 'Campus Housing Application Deadline',
    content: 'The deadline for campus housing applications for the Fall 2024 semester is June 15, 2024. Current residents who wish to renew their housing must also complete the renewal form by this date to guarantee placement.',
    date: '2024-05-01',
    category: 'deadlines',
    priority: 'high',
    hasRead: false,
  },
  {
    id: 'ann-9',
    title: 'New Elective Courses Available',
    content: 'The Department of Digital Design has introduced three new elective courses for the Fall 2024 semester: Advanced UX Research Methods, Sustainable Design Practices, and Interactive Media Production. Course registration opens on June 10.',
    date: '2024-04-28',
    category: 'academic',
    priority: 'low',
    hasRead: true,
  },
  {
    id: 'ann-10',
    title: 'Student Council Elections',
    content: 'Nominations for the Student Council 2024-2025 are now open. Students interested in running for positions must submit their nomination forms by June 8. Elections will be held online from June 15-17.',
    date: '2024-04-25',
    category: 'events',
    priority: 'medium',
    hasRead: false,
  }
];

export default function Announcements() {
  const MegaphoneIconComponent = heroIconsMap["HiMegaphone"];
  const BookmarkIconComponent = heroIconsMap["HiBookmark"];
  const CheckCircleIconComponent = heroIconsMap["HiCheckCircle"];
  const ClockIconComponent = heroIconsMap["HiClock"];
  const ExclamationCircleIconComponent = heroIconsMap["HiExclamationCircle"];
  const FlagIconComponent = heroIconsMap["HiFlag"];
  const StarIconComponent = heroIconsMap["HiStar"];
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterRead, setFilterRead] = useState<string>('all');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const categories = [
    { id: 'all', name: 'All Announcements' },
    { id: 'academic', name: 'Academic' },
    { id: 'administrative', name: 'Administrative' },
    { id: 'events', name: 'Events' },
    { id: 'deadlines', name: 'Deadlines' },
    { id: 'general', name: 'General' },
  ];
  
  const filteredAnnouncements = useMemo(() => {
    return announcements.filter(ann => {
      const matchesCategory = selectedCategory === 'all' || ann.category === selectedCategory;
      const matchesRead = filterRead === 'all' || 
        (filterRead === 'unread' && !ann.hasRead) || 
        (filterRead === 'read' && ann.hasRead);
      const matchesSearch = searchTerm.trim() === '' ||
        ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ann.content.toLowerCase().includes(searchTerm.toLowerCase());
        
      return matchesCategory && matchesRead && matchesSearch;
    });
  }, [selectedCategory, filterRead, searchTerm]);
  
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'academic':
        return <heroIconsMap.HiAcademicCap className="w-5 h-5" />;
      case 'administrative':
        return <heroIconsMap.HiClipboardDocument className="w-5 h-5" />;
      case 'events':
        return <heroIconsMap.HiCalendarDays className="w-5 h-5" />;
      case 'deadlines':
        return <heroIconsMap.HiClock className="w-5 h-5" />;
      case 'general':
        return <heroIconsMap.HiInformationCircle className="w-5 h-5" />;
      default:
        return <heroIconsMap.HiMegaphone className="w-5 h-5" />;
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'academic':
        return 'bg-blue-600';
      case 'administrative':
        return 'bg-purple-600';
      case 'events':
        return 'bg-green-600';
      case 'deadlines':
        return 'bg-red-600';
      case 'general':
        return 'bg-gray-600';
      default:
        return 'bg-gray-600';
    }
  };
  
  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'high':
        return <ExclamationCircleIconComponent className="w-5 h-5 text-red-500" />;
      case 'medium':
        return <FlagIconComponent className="w-5 h-5 text-yellow-500" />;
      case 'low':
        return <StarIconComponent className="w-5 h-5 text-blue-500" />;
      default:
        return null;
    }
  };
  
  const toggleReadStatus = (id: string) => {
    // In a real app, this would update the state and make an API call
    console.log(`Toggling read status for announcement: ${id}`);
  };
  
  return (
    <div className="flex flex-col gap-6 mx-8 text-white">
      <SectionHeader
        icon={MegaphoneIconComponent}
        title="Announcements"
      />
      
      <div className={`grid ${selectedAnnouncement ? 'grid-cols-1 lg:grid-cols-3 gap-6' : 'grid-cols-1'}`}>
        {/* Main Announcements List */}
        <div className={`flex flex-col gap-4 ${selectedAnnouncement ? 'lg:col-span-2' : ''}`}>
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-[#26232C] p-4 rounded-md">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search announcements..."
                className="w-full bg-[#35323b] pl-10 pr-4 py-2 rounded-md text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <heroIconsMap.HiMagnifyingGlass className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
            
            <div className="flex gap-2 self-end">
              <select
                className="bg-[#35323b] px-3 py-2 rounded-md text-sm"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              
              <select
                className="bg-[#35323b] px-3 py-2 rounded-md text-sm"
                value={filterRead}
                onChange={(e) => setFilterRead(e.target.value)}
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
              </select>
            </div>
          </div>
          
          {/* Announcements List */}
          {filteredAnnouncements.length > 0 ? (
            <div className="space-y-4">
              {filteredAnnouncements.map((announcement) => (
                <div 
                  key={announcement.id} 
                  className={`bg-[#26232C] rounded-md overflow-hidden cursor-pointer transition-all hover:shadow-lg ${!announcement.hasRead ? 'border-l-4 border-blue-500' : ''}`}
                  onClick={() => setSelectedAnnouncement(announcement)}
                >
                  <div className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-full mr-3 ${getCategoryColor(announcement.category)}`}>
                          {getCategoryIcon(announcement.category)}
                        </div>
                        <div>
                          <h3 className="font-medium flex items-center gap-2">
                            {announcement.title}
                            {announcement.priority === 'high' && (
                              <span className="bg-red-600 text-white text-xs py-0.5 px-2 rounded-full">
                                Important
                              </span>
                            )}
                          </h3>
                          <div className="flex items-center text-xs text-gray-400 mt-1">
                            <ClockIconComponent className="w-3.5 h-3.5 mr-1" />
                            <span>{formatDate(announcement.date)}</span>
                            <span className="mx-2">•</span>
                            <span className="capitalize">{announcement.category}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        className={`p-1.5 rounded-full ${announcement.hasRead ? 'text-gray-500 hover:bg-[#35323b]' : 'text-blue-500 hover:bg-[#35323b]'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleReadStatus(announcement.id);
                        }}
                      >
                        {announcement.hasRead ? 
                          <CheckCircleIconComponent className="w-5 h-5" /> : 
                          <BookmarkIconComponent className="w-5 h-5" />}
                      </button>
                    </div>
                    <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                      {announcement.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#26232C] p-8 rounded-md text-center text-gray-400">
              No announcements match your current filters.
            </div>
          )}
        </div>
        
        {/* Selected Announcement Detail */}
        {selectedAnnouncement && (
          <div className="bg-[#26232C] p-6 rounded-md h-fit lg:sticky lg:top-4">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-full ${getCategoryColor(selectedAnnouncement.category)}`}>
                {getCategoryIcon(selectedAnnouncement.category)}
              </div>
              <button
                className="p-1.5 rounded-full hover:bg-[#35323b]"
                onClick={() => setSelectedAnnouncement(null)}
              >
                <heroIconsMap.HiXMark className="w-5 h-5" />
              </button>
            </div>
            
            <h2 className="text-xl font-medium mb-2">
              {selectedAnnouncement.title}
            </h2>
            
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
              <div className="flex items-center">
                <ClockIconComponent className="w-4 h-4 mr-1" />
                <span>{formatDate(selectedAnnouncement.date)}</span>
              </div>
              <div className="flex items-center">
                {getPriorityIcon(selectedAnnouncement.priority)}
                <span className="ml-1 capitalize">{selectedAnnouncement.priority} Priority</span>
              </div>
            </div>
            
            <div className="border-t border-[#35323b] my-4"></div>
            
            <div className="text-sm leading-relaxed">
              {selectedAnnouncement.content}
            </div>
            
            <div className="border-t border-[#35323b] my-4"></div>
            
            <div className="flex justify-between items-center">
              <button 
                className={`flex items-center gap-1 text-sm ${selectedAnnouncement.hasRead ? 'text-gray-400' : 'text-blue-500'}`}
                onClick={() => toggleReadStatus(selectedAnnouncement.id)}
              >
                {selectedAnnouncement.hasRead ? (
                  <>
                    <CheckCircleIconComponent className="w-4 h-4" />
                    <span>Mark as unread</span>
                  </>
                ) : (
                  <>
                    <BookmarkIconComponent className="w-4 h-4" />
                    <span>Mark as read</span>
                  </>
                )}
              </button>
              
              <button className="text-sm bg-[#35323b] hover:bg-[#45424b] py-2 px-4 rounded-md flex items-center gap-1">
                <heroIconsMap.HiEnvelope className="w-4 h-4" />
                <span>Contact Office</span>
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Quick Links Section */}
      {!selectedAnnouncement && (
        <div className="bg-[#26232C] p-6 rounded-md mt-2">
          <h3 className="text-lg font-medium mb-4">Important Announcements</h3>
          <div className="space-y-3">
            {announcements
              .filter(ann => ann.priority === 'high')
              .slice(0, 3)
              .map((ann) => (
                <div 
                  key={ann.id} 
                  className="flex items-center gap-3 p-3 bg-[#35323b] rounded-md cursor-pointer hover:bg-[#45424b]"
                  onClick={() => setSelectedAnnouncement(ann)}
                >
                  <ExclamationCircleIconComponent className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-medium">{ann.title}</h4>
                    <p className="text-xs text-gray-400">{formatDate(ann.date)}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
      
      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-md font-medium mb-2">Academic Office</h3>
          <p className="text-sm text-gray-400 mb-4">For questions about exams, courses, and academic matters.</p>
          <div className="text-sm">
            <p className="flex items-center gap-2 mb-1">
              <heroIconsMap.HiEnvelope className="w-4 h-4 text-gray-400" />
              <span>academic@university.edu</span>
            </p>
            <p className="flex items-center gap-2">
              <heroIconsMap.HiPhone className="w-4 h-4 text-gray-400" />
              <span>+40 123 456 789</span>
            </p>
          </div>
        </div>
        
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-md font-medium mb-2">Administrative Office</h3>
          <p className="text-sm text-gray-400 mb-4">For questions about tuition, documents, and administrative procedures.</p>
          <div className="text-sm">
            <p className="flex items-center gap-2 mb-1">
              <heroIconsMap.HiEnvelope className="w-4 h-4 text-gray-400" />
              <span>admin@university.edu</span>
            </p>
            <p className="flex items-center gap-2">
              <heroIconsMap.HiPhone className="w-4 h-4 text-gray-400" />
              <span>+40 123 456 790</span>
            </p>
          </div>
        </div>
        
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-md font-medium mb-2">Student Services</h3>
          <p className="text-sm text-gray-400 mb-4">For questions about campus housing, student activities, and general inquiries.</p>
          <div className="text-sm">
            <p className="flex items-center gap-2 mb-1">
              <heroIconsMap.HiEnvelope className="w-4 h-4 text-gray-400" />
              <span>students@university.edu</span>
            </p>
            <p className="flex items-center gap-2">
              <heroIconsMap.HiPhone className="w-4 h-4 text-gray-400" />
              <span>+40 123 456 791</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}