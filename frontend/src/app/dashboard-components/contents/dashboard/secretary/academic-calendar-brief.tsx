import { useState } from 'react';
import { heroIconsMap } from '@/public/icons';

type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  type: 'deadline' | 'exam' | 'holiday' | 'registration' | 'meeting';
  description: string;
  priority: 'high' | 'medium' | 'low';
};

const AcademicCalendarBrief = () => {
  const [events] = useState<CalendarEvent[]>([
    {
      id: '1',
      title: 'Registration Deadline',
      date: '2024-11-15',
      type: 'deadline',
      description: 'Last day for course registration',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Midterm Exams',
      date: '2024-11-20',
      type: 'exam',
      description: 'Midterm examination period begins',
      priority: 'high'
    },
    {
      id: '3',
      title: 'Faculty Meeting',
      date: '2024-11-10',
      type: 'meeting',
      description: 'Monthly faculty meeting',
      priority: 'medium'
    },
    {
      id: '4',
      title: 'Holiday Break',
      date: '2024-12-20',
      type: 'holiday',
      description: 'Winter holiday break begins',
      priority: 'low'
    }
  ]);

  const getEventColor = (type: string) => {
    switch (type) {
      case 'deadline': return 'text-red-400 bg-red-900/20';
      case 'exam': return 'text-orange-400 bg-orange-900/20';
      case 'holiday': return 'text-green-400 bg-green-900/20';
      case 'registration': return 'text-blue-400 bg-blue-900/20';
      case 'meeting': return 'text-purple-400 bg-purple-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'deadline': return heroIconsMap.HiClock;
      case 'exam': return heroIconsMap.HiAcademicCap;
      case 'holiday': return heroIconsMap.HiSun;
      case 'registration': return heroIconsMap.HiClipboardDocument;
      case 'meeting': return heroIconsMap.HiUserGroup;
      default: return heroIconsMap.HiCalendarDays;
    }
  };

  const today = new Date();
  const upcomingEvents = events
    .filter(event => new Date(event.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 4);

  const getDaysUntil = (date: string) => {
    const eventDate = new Date(date);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <heroIconsMap.HiCalendarDays className="w-6 h-6 text-[#9C6FE4] mr-3" />
          <div>
            <h3 className="text-lg font-medium text-white">Academic Calendar</h3>
            <p className="text-sm text-gray-400">Upcoming important dates</p>
          </div>
        </div>
        <button className="text-[#9C6FE4] hover:text-[#8959df] text-sm">
          View Full Calendar
        </button>
      </div>

      {/* Current Month Overview */}
      <div className="bg-[#35323b] p-3 rounded-md mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">
            {today.toLocaleDateString('en-US', { month: 'long' })}
          </div>
          <div className="text-sm text-gray-400">
            {upcomingEvents.length} upcoming events
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="space-y-3 mb-4">
        <h4 className="text-sm font-medium text-gray-300">Upcoming Events</h4>
        {upcomingEvents.map(event => {
          const IconComponent = getEventIcon(event.type);
          const daysUntil = getDaysUntil(event.date);
          
          return (
            <div key={event.id} className="p-3 bg-[#35323b] rounded-md">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <IconComponent className="w-4 h-4 text-[#9C6FE4]" />
                  <span className="font-medium text-white text-sm">{event.title}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${getEventColor(event.type)}`}>
                  {event.type}
                </span>
              </div>
              
              <div className="text-xs text-gray-400 mb-1">
                {event.description}
              </div>
              
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">
                  {new Date(event.date).toLocaleDateString()}
                </span>
                <span className={`font-medium ${
                  daysUntil <= 3 ? 'text-red-400' : 
                  daysUntil <= 7 ? 'text-yellow-400' : 
                  'text-green-400'
                }`}>
                  {daysUntil === 0 ? 'Today' : 
                   daysUntil === 1 ? 'Tomorrow' : 
                   `${daysUntil} days`}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md text-sm flex items-center justify-center">
          <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
          Add Event
        </button>
        <button className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md text-sm">
          <heroIconsMap.HiCog className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AcademicCalendarBrief;