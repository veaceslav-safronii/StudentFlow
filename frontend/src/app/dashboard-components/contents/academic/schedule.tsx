import { useState, useMemo } from 'react';
import { heroIconsMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';

type Course = {
  id: string;
  name: string;
  type: 'core' | 'elective' | 'practical' | 'workshop';
  location: string;
  instructor: string;
};

type ScheduleEvent = {
  courseId: string;
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';
  startTime: string; // 24-hour format HH:MM
  endTime: string;   // 24-hour format HH:MM
  notes?: string;
};

// Course data
const courses: Record<string, Course> = {
  'UXD301': {
    id: 'UXD301',
    name: 'UX/UI Design Principles',
    type: 'core',
    location: 'Design Lab 1',
    instructor: 'Prof. Amanda Chen'
  },
  'DIG205': {
    id: 'DIG205',
    name: 'Digital Illustration',
    type: 'core',
    location: 'Digital Arts Studio',
    instructor: 'Dr. Michael Rivera'
  },
  'WEB201': {
    id: 'WEB201',
    name: 'Web Development',
    type: 'core',
    location: 'Computer Lab 3',
    instructor: 'Prof. James Wilson'
  },
  'COL101': {
    id: 'COL101',
    name: 'Color Theory',
    type: 'elective',
    location: 'Arts Building 204',
    instructor: 'Dr. Sarah Johnson'
  },
  'UXR202': {
    id: 'UXR202',
    name: 'UX Research Methods',
    type: 'core',
    location: 'Design Lab 2',
    instructor: 'Dr. Lisa Park'
  },
  'HIS303': {
    id: 'HIS303',
    name: 'History of Design',
    type: 'elective',
    location: 'Humanities Hall 101',
    instructor: 'Prof. Robert Garcia'
  },
  'PRD401': {
    id: 'PRD401',
    name: 'Product Design',
    type: 'practical',
    location: 'Design Studio A',
    instructor: 'Prof. Emily Zhang'
  },
  'TYP102': {
    id: 'TYP102',
    name: 'Typography Basics',
    type: 'workshop',
    location: 'Arts Building 103',
    instructor: 'Dr. Thomas Lee'
  }
};

// Schedule data
const scheduleEvents: ScheduleEvent[] = [
  { courseId: 'UXD301', day: 'monday', startTime: '08:00', endTime: '09:50', notes: 'Project Presentation' },
  { courseId: 'DIG205', day: 'monday', startTime: '10:00', endTime: '11:50' },
  { courseId: 'HIS303', day: 'monday', startTime: '14:00', endTime: '15:50', notes: 'Essay Due Today' },
  { courseId: 'PRD401', day: 'monday', startTime: '16:00', endTime: '17:50', notes: 'Prototype Review' },
  { courseId: 'COL101', day: 'monday', startTime: '18:00', endTime: '19:50', notes: 'Final Session' },
  
  { courseId: 'COL101', day: 'tuesday', startTime: '10:00', endTime: '11:50' },
  { courseId: 'UXR202', day: 'tuesday', startTime: '14:00', endTime: '15:50' },
  { courseId: 'WEB201', day: 'tuesday', startTime: '16:00', endTime: '17:50' },
  
  { courseId: 'WEB201', day: 'wednesday', startTime: '08:00', endTime: '09:50' },
  { courseId: 'PRD401', day: 'wednesday', startTime: '12:00', endTime: '13:50' },
  { courseId: 'DIG205', day: 'wednesday', startTime: '14:00', endTime: '15:50' },
  { courseId: 'TYP102', day: 'wednesday', startTime: '18:00', endTime: '19:50' },
  
  { courseId: 'DIG205', day: 'thursday', startTime: '08:00', endTime: '09:50' },
  { courseId: 'UXR202', day: 'thursday', startTime: '10:00', endTime: '11:50' },
  { courseId: 'WEB201', day: 'thursday', startTime: '14:00', endTime: '15:50' },
  { courseId: 'COL101', day: 'thursday', startTime: '16:00', endTime: '17:50' },
  
  { courseId: 'HIS303', day: 'friday', startTime: '10:00', endTime: '11:50' },
  { courseId: 'TYP102', day: 'friday', startTime: '12:00', endTime: '13:50' },
  { courseId: 'UXD301', day: 'friday', startTime: '16:00', endTime: '17:50' },
  { courseId: 'PRD401', day: 'friday', startTime: '18:00', endTime: '19:50' }
];

// Time slots for the schedule
const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];

// Days of the week
const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function Schedule() {
  const CalendarIconComponent = heroIconsMap["HiCalendar"];
  const LocationIconComponent = heroIconsMap["HiMapPin"];
  const UserIconComponent = heroIconsMap["HiUser"];
  const NotesIconComponent = heroIconsMap["HiDocumentText"];
  const ClockIconComponent = heroIconsMap["HiClock"];
  
  const [currentWeekOffset, setCurrentWeekOffset] = useState<number>(0);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [viewType, setViewType] = useState<'week' | 'list'>('week');
  
  // Calculate current week dates
  const weekInfo = useMemo(() => {
    const today = new Date();
    const startOfWeek = new Date(today);
    
    // Set to Monday of current week
    const dayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday, etc.
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // If Sunday, go back 6 days, otherwise go to Monday
    startOfWeek.setDate(today.getDate() + diff);
    
    // Apply week offset
    startOfWeek.setDate(startOfWeek.getDate() + (currentWeekOffset * 7));
    
    // Create array of dates for the week
    const weekDates = [];
    for (let i = 0; i < 5; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      weekDates.push(date);
    }
    
    // Format for display
    const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };
    
    const formatDayMonth = (date: Date) => {
      return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    };
    
    const isCurrentWeek = currentWeekOffset === 0;
    const isToday = (date: Date) => {
      const now = new Date();
      return date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();
    };
    
    return {
      weekRange: `${formatDate(weekDates[0])} - ${formatDate(weekDates[4])}`,
      weekDates,
      formatDayMonth,
      isCurrentWeek,
      isToday
    };
  }, [currentWeekOffset]);
  
  const formatTimeDisplay = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  };
  
  const getTimePosition = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return (hours + minutes / 60) - 8; // 8 AM is the start time (0 position)
  };
  
  const getTypeColor = (type: string) => {
    switch(type) {
      case 'core': return 'bg-blue-600';
      case 'elective': return 'bg-green-600';
      case 'practical': return 'bg-purple-600';
      case 'workshop': return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };
  
  const getTypeBorderColor = (type: string) => {
    switch(type) {
      case 'core': return 'border-blue-400';
      case 'elective': return 'border-green-400';
      case 'practical': return 'border-purple-400';
      case 'workshop': return 'border-yellow-400';
      default: return 'border-gray-400';
    }
  };
  
  const handlePreviousWeek = () => {
    setCurrentWeekOffset(prev => prev - 1);
  };
  
  const handleNextWeek = () => {
    setCurrentWeekOffset(prev => prev + 1);
  };
  
  const handleTodayClick = () => {
    setCurrentWeekOffset(0);
  };
  
  const handleCourseClick = (courseId: string) => {
    if (selectedCourseId === courseId) {
      setSelectedCourseId(null);
    } else {
      setSelectedCourseId(courseId);
    }
  };
  
  const selectedCourse = selectedCourseId ? courses[selectedCourseId] : null;
  const selectedCourseEvents = selectedCourseId 
    ? scheduleEvents.filter(event => event.courseId === selectedCourseId)
    : [];

  return (
    <div className="flex flex-col gap-6 mx-8 text-white">
      <SectionHeader
        icon={CalendarIconComponent}
        title={`Weekly Schedule: ${weekInfo.weekRange}`}
      />
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-2">
        {/* Week Navigation */}
        <div className="flex items-center gap-2">
          <button 
            className="p-2 bg-[#26232C] hover:bg-[#35323b] rounded-md"
            onClick={handlePreviousWeek}
          >
            <heroIconsMap.HiChevronLeft className="w-5 h-5" />
          </button>
          
          {!weekInfo.isCurrentWeek && (
            <button 
              className="px-4 py-2 bg-[#35323b] hover:bg-[#45434b] rounded-md text-sm"
              onClick={handleTodayClick}
            >
              Today
            </button>
          )}
          
          <button 
            className="p-2 bg-[#26232C] hover:bg-[#35323b] rounded-md"
            onClick={handleNextWeek}
          >
            <heroIconsMap.HiChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* View Type Switcher */}
        <div className="flex items-center gap-2 bg-[#26232C] p-1 rounded-md">
          <button 
            className={`px-4 py-1.5 rounded-md text-sm ${
              viewType === 'week' ? 'bg-[#35323b]' : 'hover:bg-[#2d2a32]'
            }`}
            onClick={() => setViewType('week')}
          >
            Week View
          </button>
          <button 
            className={`px-4 py-1.5 rounded-md text-sm ${
              viewType === 'list' ? 'bg-[#35323b]' : 'hover:bg-[#2d2a32]'
            }`}
            onClick={() => setViewType('list')}
          >
            List View
          </button>
        </div>
      </div>
      
      {/* Week View */}
      {viewType === 'week' && (
        <div className="bg-[#26232C] p-2 md:p-4 rounded-md">
          <div className="flex min-w-max">
            {/* Time Labels Column */}
            <div className="w-16 mr-2 pt-12">
              {timeSlots.map((time, index) => (
                <div 
                  key={index} 
                  className="h-12 flex items-start justify-end pr-2 text-xs text-gray-400"
                >
                  {formatTimeDisplay(time)}
                </div>
              ))}
            </div>
            
            {/* Days Columns */}
            <div className="flex flex-1">
              {days.map((day, dayIndex) => {
                const eventsForDay = scheduleEvents.filter(event => event.day === day);
                const currentDate = weekInfo.weekDates[dayIndex];
                const isToday = weekInfo.isToday(currentDate);
                
                return (
                  <div 
                    key={day} 
                    className={`flex-1 min-w-[140px] border-l border-[#35323b] ${
                      isToday ? 'bg-[#35323b] bg-opacity-30' : ''
                    }`}
                  >
                    {/* Day Header */}
                    <div className={`h-12 flex flex-col items-center justify-center border-b border-[#35323b] ${
                      isToday ? 'bg-[#35323b]' : ''
                    }`}>
                      <div className="font-medium">{dayLabels[dayIndex]}</div>
                      <div className="text-xs text-gray-400">{weekInfo.formatDayMonth(currentDate)}</div>
                    </div>
                    
                    {/* Day Content with Events */}
                    <div className="relative" style={{ height: `${timeSlots.length * 3}rem` }}>
                      {/* Hour Grid Lines */}
                      {timeSlots.map((_, index) => (
                        <div 
                          key={index} 
                          className="absolute w-full border-b border-[#35323b] border-dashed opacity-60"
                          style={{ top: `${index * 3}rem`, height: '3rem' }} 
                        />
                      ))}
                      
                      {/* Events */}
                      {eventsForDay.map((event, index) => {
                        const course = courses[event.courseId];
                        const startPos = getTimePosition(event.startTime);
                        const endPos = getTimePosition(event.endTime);
                        const duration = endPos - startPos;
                        const isSelected = selectedCourseId === event.courseId;
                        
                        return (
                          <div 
                            key={index}
                            onClick={() => handleCourseClick(event.courseId)}
                            className={`absolute w-[95%] rounded-md p-2 overflow-hidden shadow-sm cursor-pointer transition-all
                              ${getTypeColor(course.type)} ${getTypeBorderColor(course.type)} 
                              ${isSelected ? 'border-2 z-10' : 'border-l-4 hover:shadow-md'}`}
                            style={{ 
                              top: `${startPos * 3}rem`,
                              height: `${duration * 3}rem`,
                              left: '2.5%',
                            }}
                          >
                            <div className="font-medium text-sm line-clamp-1">{course.name}</div>
                            <div className="text-xs opacity-90 line-clamp-1">{course.location}</div>
                            {event.notes && duration > 1 && (
                              <div className="text-xs mt-1 opacity-80 italic line-clamp-1">
                                {event.notes}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      
      {/* List View */}
      {viewType === 'list' && (
        <div className="bg-[#26232C] rounded-md divide-y divide-[#35323b]">
          {days.map((day, dayIndex) => {
            const eventsForDay = scheduleEvents.filter(event => event.day === day);
            const currentDate = weekInfo.weekDates[dayIndex];
            const isToday = weekInfo.isToday(currentDate);
            
            return (
              <div key={day} className={`${isToday ? 'bg-[#35323b] bg-opacity-30' : ''}`}>
                {/* Day Header */}
                <div className={`flex items-center gap-3 p-4 ${isToday ? 'bg-[#35323b]' : ''}`}>
                  <div className={`${
                    isToday ? 'text-white font-medium' : 'text-gray-400'
                  }`}>
                    <div className="text-lg font-medium">{dayLabels[dayIndex]}</div>
                    <div className="text-sm">{weekInfo.formatDayMonth(currentDate)}</div>
                  </div>
                  
                  {isToday && (
                    <span className="bg-blue-600 text-xs py-0.5 px-2 rounded-full">
                      Today
                    </span>
                  )}
                </div>
                
                {/* Events for the day */}
                {eventsForDay.length > 0 ? (
                  <div className="divide-y divide-[#35323b]">
                    {eventsForDay
                      .sort((a, b) => a.startTime.localeCompare(b.startTime))
                      .map((event, eventIndex) => {
                        const course = courses[event.courseId];
                        const isSelected = selectedCourseId === event.courseId;
                        
                        return (
                          <div 
                            key={eventIndex}
                            onClick={() => handleCourseClick(event.courseId)}
                            className={`flex p-4 hover:bg-[#35323b] cursor-pointer ${
                              isSelected ? 'bg-[#35323b]' : ''
                            }`}
                          >
                            {/* Time Column */}
                            <div className="w-24 text-sm">
                              <div className="font-medium">{formatTimeDisplay(event.startTime)}</div>
                              <div className="text-gray-400">{formatTimeDisplay(event.endTime)}</div>
                            </div>
                            
                            {/* Course Info Column */}
                            <div className="flex-1">
                              <div className="flex items-center">
                                <div className={`w-3 h-3 rounded-full ${getTypeColor(course.type)} mr-2`}></div>
                                <h4 className="font-medium">{course.name}</h4>
                              </div>
                              <div className="flex items-center text-xs text-gray-400 mt-1">
                                <LocationIconComponent className="w-3.5 h-3.5 mr-1" />
                                <span>{course.location}</span>
                              </div>
                              {event.notes && (
                                <div className="flex items-start text-xs text-gray-400 mt-1">
                                  <NotesIconComponent className="w-3.5 h-3.5 mr-1 mt-0.5" />
                                  <span>{event.notes}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <div className="p-4 text-gray-400 text-sm italic">
                    No scheduled events
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      
      {/* Selected Course Details */}
      {selectedCourse && (
        <div className="bg-[#26232C] p-6 rounded-md">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center">
              <div className={`w-4 h-4 rounded-full ${getTypeColor(selectedCourse.type)} mr-2`}></div>
              <h3 className="text-lg font-medium">{selectedCourse.name} ({selectedCourse.id})</h3>
            </div>
            <button 
              className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-[#35323b]"
              onClick={() => setSelectedCourseId(null)}
            >
              <heroIconsMap.HiXMark className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 mb-6">
            <div className="flex items-center">
              <UserIconComponent className="w-5 h-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-400">Instructor</div>
                <div>{selectedCourse.instructor}</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <LocationIconComponent className="w-5 h-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-400">Location</div>
                <div>{selectedCourse.location}</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <CalendarIconComponent className="w-5 h-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-400">Course Type</div>
                <div className="capitalize">{selectedCourse.type}</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <ClockIconComponent className="w-5 h-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-400">Weekly Sessions</div>
                <div>{selectedCourseEvents.length} sessions</div>
              </div>
            </div>
          </div>
          
          <h4 className="font-medium mb-3">Weekly Schedule</h4>
          <div className="space-y-2">
            {selectedCourseEvents
              .sort((a, b) => {
                // Sort by day of week first
                const dayOrder = { 'monday': 0, 'tuesday': 1, 'wednesday': 2, 'thursday': 3, 'friday': 4 };
                const dayDiff = dayOrder[a.day] - dayOrder[b.day];
                if (dayDiff !== 0) return dayDiff;
                
                // Then sort by start time
                return a.startTime.localeCompare(b.startTime);
              })
              .map((event, idx) => (
                <div key={idx} className="flex items-center bg-[#35323b] p-3 rounded-md">
                  <div className="w-24 font-medium capitalize">
                    {event.day.substring(0, 3)}
                  </div>
                  <div className="flex-1">
                    {formatTimeDisplay(event.startTime)} - {formatTimeDisplay(event.endTime)}
                  </div>
                  {event.notes && (
                    <div className="text-sm text-gray-400 italic">
                      {event.notes}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
      
      {/* Legend */}
      <div className="bg-[#26232C] p-6 rounded-md mt-2">
        <h3 className="text-lg font-medium mb-4">Legend</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-blue-500 mr-2"></div>
            <span>Core Courses</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
            <span>Elective Courses</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-purple-500 mr-2"></div>
            <span>Practical Sessions</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-yellow-500 mr-2"></div>
            <span>Workshops</span>
          </div>
        </div>
      </div>
    </div>
  );
}