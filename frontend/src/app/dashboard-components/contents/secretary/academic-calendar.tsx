import { useState, useMemo } from 'react';
import { heroIconsMap } from '@/public/icons';

// Types
type CalendarEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  time?: string;
  endTime?: string;
  type: 'academic' | 'deadline' | 'exam' | 'holiday' | 'meeting' | 'registration' | 'orientation' | 'ceremony';
  category: 'university' | 'department' | 'course' | 'administrative';
  location?: string;
  organizer: string;
  participants: string[];
  priority: 'high' | 'medium' | 'low';
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
  recurring: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  notifications: boolean;
  attachments: string[];
  notes?: string;
};

type CalendarView = 'month' | 'week' | 'day' | 'list';

export default function AcademicCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: 'evt001',
      title: 'Fall Semester Registration Deadline',
      description: 'Last day for course registration for Fall 2024 semester',
      date: '2024-11-15',
      time: '23:59',
      type: 'deadline',
      category: 'university',
      organizer: 'Registrar Office',
      participants: ['All Students'],
      priority: 'high',
      status: 'scheduled',
      recurring: 'none',
      notifications: true,
      attachments: ['registration_guidelines.pdf']
    },
    {
      id: 'evt002',
      title: 'Midterm Examinations',
      description: 'Midterm examination period for all courses',
      date: '2024-11-20',
      endDate: '2024-11-25',
      type: 'exam',
      category: 'university',
      organizer: 'Academic Affairs',
      participants: ['All Students', 'Faculty'],
      priority: 'high',
      status: 'confirmed',
      recurring: 'none',
      notifications: true,
      attachments: ['exam_schedule.pdf']
    },
    {
      id: 'evt003',
      title: 'Faculty Senate Meeting',
      description: 'Monthly faculty senate meeting to discuss academic policies',
      date: '2024-11-10',
      time: '14:00',
      endTime: '16:00',
      type: 'meeting',
      category: 'university',
      location: 'Conference Room A',
      organizer: 'Faculty Senate',
      participants: ['Faculty Members', 'Department Heads'],
      priority: 'medium',
      status: 'scheduled',
      recurring: 'monthly',
      notifications: true,
      attachments: ['agenda.pdf']
    },
    {
      id: 'evt004',
      title: 'Thanksgiving Break',
      description: 'University closed for Thanksgiving holiday',
      date: '2024-11-28',
      endDate: '2024-11-29',
      type: 'holiday',
      category: 'university',
      organizer: 'Administration',
      participants: ['All'],
      priority: 'low',
      status: 'confirmed',
      recurring: 'yearly',
      notifications: false,
      attachments: []
    },
    {
      id: 'evt005',
      title: 'New Student Orientation',
      description: 'Orientation program for incoming students',
      date: '2024-12-02',
      time: '09:00',
      endTime: '17:00',
      type: 'orientation',
      category: 'university',
      location: 'Main Auditorium',
      organizer: 'Student Affairs',
      participants: ['New Students', 'Student Advisors'],
      priority: 'high',
      status: 'scheduled',
      recurring: 'none',
      notifications: true,
      attachments: ['orientation_schedule.pdf', 'welcome_packet.pdf']
    }
  ]);

  // State
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [currentView, setCurrentView] = useState<CalendarView>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Filtered events
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesType = typeFilter === 'all' || event.type === typeFilter;
      const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
      const matchesSearch = searchTerm === '' || 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesType && matchesCategory && matchesSearch;
    });
  }, [events, typeFilter, categoryFilter, searchTerm]);

  // Get events for current month
  const currentMonthEvents = useMemo(() => {
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    
    return filteredEvents.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate >= startOfMonth && eventDate <= endOfMonth;
    });
  }, [filteredEvents, currentDate]);

  // Upcoming events (next 7 days)
  const upcomingEvents = useMemo(() => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return filteredEvents
      .filter(event => {
        const eventDate = new Date(event.date);
        return eventDate >= today && eventDate <= nextWeek;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredEvents]);

  // Analytics
  const analytics = useMemo(() => {
    const total = events.length;
    const thisMonth = currentMonthEvents.length;
    const upcoming = upcomingEvents.length;
    const high_priority = events.filter(e => e.priority === 'high').length;
    
    const byType = events.reduce((acc, event) => {
      acc[event.type] = (acc[event.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return { total, thisMonth, upcoming, high_priority, byType };
  }, [events, currentMonthEvents, upcomingEvents]);

  // Get event type color
  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'academic': return 'text-blue-400 bg-blue-900/20';
      case 'deadline': return 'text-red-400 bg-red-900/20';
      case 'exam': return 'text-orange-400 bg-orange-900/20';
      case 'holiday': return 'text-green-400 bg-green-900/20';
      case 'meeting': return 'text-purple-400 bg-purple-900/20';
      case 'registration': return 'text-yellow-400 bg-yellow-900/20';
      case 'orientation': return 'text-indigo-400 bg-indigo-900/20';
      case 'ceremony': return 'text-pink-400 bg-pink-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  // Get event type icon
  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'academic': return heroIconsMap.HiAcademicCap;
      case 'deadline': return heroIconsMap.HiClock;
      case 'exam': return heroIconsMap.HiClipboardDocumentCheck;
      case 'holiday': return heroIconsMap.HiSun;
      case 'meeting': return heroIconsMap.HiUserGroup;
      case 'registration': return heroIconsMap.HiClipboardDocument;
      case 'orientation': return heroIconsMap.HiInformationCircle;
      case 'ceremony': return heroIconsMap.HiTrophy;
      default: return heroIconsMap.HiCalendarDays;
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

  // Navigation helpers
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-white flex items-center">
          <heroIconsMap.HiCalendarDays className="w-7 h-7 mr-3 text-[#9C6FE4]" />
          Academic Calendar
        </h1>
        <p className="text-gray-400">Manage academic events, deadlines, and important dates</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <div className="text-2xl font-bold">{analytics.total}</div>
              <div className="text-xs text-gray-300">Total Events</div>
            </div>
            <div className="bg-[#9C6FE4]/20 p-2.5 rounded-full">
              <heroIconsMap.HiCalendarDays className="w-6 h-6 text-[#9C6FE4]" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <div className="text-2xl font-bold">{analytics.thisMonth}</div>
              <div className="text-xs text-gray-300">This Month</div>
            </div>
            <div className="bg-blue-500/20 p-2.5 rounded-full">
              <heroIconsMap.HiCalendar className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <div className="text-2xl font-bold">{analytics.upcoming}</div>
              <div className="text-xs text-gray-300">Next 7 Days</div>
            </div>
            <div className="bg-green-500/20 p-2.5 rounded-full">
              <heroIconsMap.HiClock className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <div className="text-2xl font-bold">{analytics.high_priority}</div>
              <div className="text-xs text-gray-300">High Priority</div>
            </div>
            <div className="bg-red-500/20 p-2.5 rounded-full">
              <heroIconsMap.HiExclamationTriangle className="w-6 h-6 text-red-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Controls */}
      <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Navigation */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousMonth}
                className="p-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded"
              >
                <heroIconsMap.HiChevronLeft className="w-4 h-4" />
              </button>
              <h2 className="text-lg font-medium text-white min-w-[200px] text-center">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <button
                onClick={goToNextMonth}
                className="p-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded"
              >
                <heroIconsMap.HiChevronRight className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={goToToday}
              className="px-3 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm"
            >
              Today
            </button>
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-2">
            {(['month', 'week', 'day', 'list'] as CalendarView[]).map(view => (
              <button
                key={view}
                onClick={() => setCurrentView(view)}
                className={`px-3 py-2 rounded text-sm capitalize ${
                  currentView === view
                    ? 'bg-gradient-to-r from-[#9C6FE4] to-[#8959df] text-white'
                    : 'bg-[#35323b] text-gray-300 hover:text-white hover:bg-[#423d4a]'
                }`}
              >
                {view}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
            />
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="academic">Academic</option>
              <option value="deadline">Deadline</option>
              <option value="exam">Exam</option>
              <option value="holiday">Holiday</option>
              <option value="meeting">Meeting</option>
              <option value="registration">Registration</option>
              <option value="orientation">Orientation</option>
              <option value="ceremony">Ceremony</option>
            </select>

            <button
              onClick={() => setShowAddEvent(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded flex items-center"
            >
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              Add Event
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Calendar Area */}
        <div className="lg:col-span-2">
          {currentView === 'list' ? (
            /* List View */
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md overflow-hidden">
              <div className="p-4 bg-[#35323b] border-b border-[#2d2a33]">
                <h3 className="text-lg font-medium text-white">Events List</h3>
              </div>
              <div className="divide-y divide-[#35323b]">
                {filteredEvents.map(event => {
                  const IconComponent = getEventTypeIcon(event.type);
                  return (
                    <div key={event.id} className="p-4 hover:bg-[#35323b]/40 cursor-pointer" onClick={() => setSelectedEvent(event)}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start">
                          <IconComponent className="w-5 h-5 text-[#9C6FE4] mr-3 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-white">{event.title}</h4>
                            <p className="text-sm text-gray-400">{event.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                              {event.time && <span>{event.time}</span>}
                              {event.location && <span>📍 {event.location}</span>}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${getEventTypeColor(event.type)}`}>
                            {event.type}
                          </span>
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(event.priority)}`}></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Calendar Grid View */
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md overflow-hidden">
              <div className="p-4 bg-[#35323b] border-b border-[#2d2a33]">
                <h3 className="text-lg font-medium text-white">Calendar View</h3>
              </div>
              <div className="p-4">
                {/* Calendar implementation would go here */}
                <div className="text-center text-gray-400 py-8">
                  <heroIconsMap.HiCalendarDays className="w-12 h-12 mx-auto mb-4" />
                  <p>Calendar grid view coming soon</p>
                  <p className="text-sm">Use List view to see all events</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Events */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md">
            <div className="p-4 bg-[#35323b] border-b border-[#2d2a33]">
              <h3 className="text-lg font-medium text-white">Upcoming Events</h3>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                {upcomingEvents.slice(0, 5).map(event => {
                  const IconComponent = getEventTypeIcon(event.type);
                  const daysUntil = Math.ceil((new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                  
                  return (
                    <div key={event.id} className="p-3 bg-[#35323b] rounded-md cursor-pointer hover:bg-[#423d4a]" onClick={() => setSelectedEvent(event)}>
                      <div className="flex items-start">
                        <IconComponent className="w-4 h-4 text-[#9C6FE4] mr-2 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-white">{event.title}</h4>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-gray-400">
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span className={`text-xs font-medium ${
                              daysUntil === 0 ? 'text-red-400' : 
                              daysUntil <= 3 ? 'text-orange-400' : 
                              'text-green-400'
                            }`}>
                              {daysUntil === 0 ? 'Today' : 
                               daysUntil === 1 ? 'Tomorrow' : 
                               `${daysUntil} days`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Event Types Distribution */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md">
            <div className="p-4 bg-[#35323b] border-b border-[#2d2a33]">
              <h3 className="text-lg font-medium text-white">Event Types</h3>
            </div>
            <div className="p-4">
              <div className="space-y-2">
                {Object.entries(analytics.byType).map(([type, count]) => {
                  const IconComponent = getEventTypeIcon(type);
                  return (
                    <div key={type} className="flex items-center justify-between p-2 bg-[#35323b] rounded">
                      <div className="flex items-center">
                        <IconComponent className="w-4 h-4 text-[#9C6FE4] mr-2" />
                        <span className="text-sm text-gray-300 capitalize">{type.replace('_', ' ')}</span>
                      </div>
                      <span className="text-sm font-medium text-white">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Event Details</h3>
              <button 
                onClick={() => setSelectedEvent(null)}
                className="text-gray-400 hover:text-white"
              >
                <heroIconsMap.HiXMark className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Event Header */}
              <div className="bg-[#35323b] p-4 rounded-md">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-xl font-medium text-white">{selectedEvent.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs ${getEventTypeColor(selectedEvent.type)}`}>
                    {selectedEvent.type}
                  </span>
                </div>
                <p className="text-gray-300">{selectedEvent.description}</p>
              </div>

              {/* Event Details */}
              <div className="bg-[#35323b] p-4 rounded-md">
                <h5 className="font-medium text-white mb-3">Event Information</h5>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Date:</span>
                    <span className="text-white ml-2">{new Date(selectedEvent.date).toLocaleDateString()}</span>
                  </div>
                  {selectedEvent.endDate && (
                    <div>
                      <span className="text-gray-400">End Date:</span>
                      <span className="text-white ml-2">{new Date(selectedEvent.endDate).toLocaleDateString()}</span>
                    </div>
                  )}
                  {selectedEvent.time && (
                    <div>
                      <span className="text-gray-400">Time:</span>
                      <span className="text-white ml-2">
                        {selectedEvent.time}
                        {selectedEvent.endTime && ` - ${selectedEvent.endTime}`}
                      </span>
                    </div>
                  )}
                  {selectedEvent.location && (
                    <div>
                      <span className="text-gray-400">Location:</span>
                      <span className="text-white ml-2">{selectedEvent.location}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-400">Organizer:</span>
                    <span className="text-white ml-2">{selectedEvent.organizer}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Priority:</span>
                    <span className={`ml-2 ${getPriorityColor(selectedEvent.priority)}`}>
                      {selectedEvent.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Participants */}
              {selectedEvent.participants.length > 0 && (
                <div className="bg-[#35323b] p-4 rounded-md">
                  <h5 className="font-medium text-white mb-2">Participants</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedEvent.participants.map((participant, index) => (
                      <span key={index} className="px-2 py-1 bg-[#2d2a33] text-gray-300 rounded text-sm">
                        {participant}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {selectedEvent.notes && (
                <div className="bg-[#35323b] p-4 rounded-md">
                  <h5 className="font-medium text-white mb-2">Notes</h5>
                  <p className="text-gray-300 text-sm">{selectedEvent.notes}</p>
                </div>
              )}

              {/* Attachments */}
              {selectedEvent.attachments.length > 0 && (
                <div className="bg-[#35323b] p-4 rounded-md">
                  <h5 className="font-medium text-white mb-2">Attachments</h5>
                  <div className="space-y-2">
                    {selectedEvent.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-[#2d2a33] rounded">
                        <span className="text-sm text-gray-300">{attachment}</span>
                        <button className="text-[#9C6FE4] hover:text-[#8959df] text-sm">
                          <heroIconsMap.HiArrowDownTray className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded">
                  Edit Event
                </button>
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded">
                  Send Notification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}