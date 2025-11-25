import { heroIconsMap } from '@/public/icons';
import Link from 'next/link';

export default function SystemStatsBrief() {
    // Mock data for system stats
    const stats = [
        { 
            id: 1, 
            title: "Active Users", 
            value: 1247, 
            change: 12.5, 
            trend: "up", 
            icon: "HiUser", 
            color: "from-[#9C6FE4] to-[#8959df]" 
        },
        { 
            id: 2, 
            title: "Total Courses", 
            value: 86, 
            change: 5.2, 
            trend: "up", 
            icon: "HiAcademicCap", 
            color: "from-[#63B3ED] to-[#5597ca]" 
        },
        { 
            id: 3, 
            title: "System Load", 
            value: "28%", 
            change: -3.1, 
            trend: "down", 
            icon: "HiCog", 
            color: "from-[#4FD1C5] to-[#3db9ae]" 
        },
        { 
            id: 4, 
            title: "Storage Used", 
            value: "65%", 
            change: 8.4, 
            trend: "up", 
            icon: "HiFolder", 
            color: "from-[#F6AD55] to-[#e09b43]" 
        }
    ];

    // Event logs (newest first)
    const eventLogs = [
        { 
            id: 1, 
            message: "Database backup completed successfully", 
            timestamp: "Today, 03:15 AM", 
            type: "success" 
        },
        { 
            id: 2, 
            message: "System update scheduled for tomorrow", 
            timestamp: "Today, 01:32 AM", 
            type: "info" 
        },
        { 
            id: 3, 
            message: "High CPU usage detected", 
            timestamp: "Yesterday, 10:45 PM", 
            type: "warning" 
        },
        { 
            id: 4, 
            message: "Failed login attempts from IP 203.0.113.42", 
            timestamp: "Yesterday, 08:12 PM", 
            type: "error" 
        }
    ];

    // Get icon component for event log type
    const getEventIcon = (type: string) => {
        switch(type) {
            case "success": 
                return <heroIconsMap.HiCheckCircle className="w-5 h-5 text-green-500" />;
            case "info": 
                return <heroIconsMap.HiInformationCircle className="w-5 h-5 text-blue-500" />;
            case "warning": 
                return <heroIconsMap.HiExclamationTriangle className="w-5 h-5 text-yellow-500" />;
            case "error": 
                return <heroIconsMap.HiXCircle className="w-5 h-5 text-red-500" />;
            default: 
                return <heroIconsMap.HiDocumentText className="w-5 h-5 text-gray-400" />;
        }
    };

    return (
        <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md border-t border-[#35323b] h-full">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-white flex items-center">
                    <heroIconsMap.HiChartBar className="w-5 h-5 mr-2 text-[#9C6FE4]" />
                    System Overview
                </h2>
                <Link href="#" className="text-sm text-[#9C6FE4] hover:text-[#b48deb] transition-colors hover:underline flex items-center">
                    Details <heroIconsMap.HiChevronRight className="w-4 h-4 ml-1" />
                </Link>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                {stats.map(stat => {
                    // Check if icon exists in heroIconsMap, use a fallback if not
                    const iconKey = stat.icon as keyof typeof heroIconsMap;
                    // Use HiQuestionMarkCircle or another icon that definitely exists as fallback
                    const IconComponent = heroIconsMap[iconKey] || heroIconsMap.HiQuestionMarkCircle;
                    
                    return (
                        <div key={stat.id} className="bg-gradient-to-r from-[#35323b] to-[#322f37] p-3 rounded-md shadow-sm border-l-2 border-[#9C6FE4]/30">
                            <div className="flex justify-between items-center mb-1">
                                <div className={`bg-gradient-to-r ${stat.color} p-2 rounded-md shadow-sm`}>
                                    <IconComponent className="w-4 h-4 text-white" />
                                </div>
                                <div className={`text-xs font-medium px-2 py-1 rounded-full flex items-center ${
                                    stat.trend === 'up' ? 
                                        (stat.id === 3 || stat.id === 4 ? 'bg-red-900/20 text-red-400' : 'bg-green-900/20 text-green-400') : 
                                        (stat.id === 3 || stat.id === 4 ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400')
                                }`}>
                                    {stat.trend === 'up' ? 
                                        <heroIconsMap.HiArrowUp className="w-3 h-3 mr-1" /> : 
                                        <heroIconsMap.HiArrowDown className="w-3 h-3 mr-1" />
                                    }
                                    {Math.abs(stat.change)}%
                                </div>
                            </div>
                            <div className="text-lg font-bold text-white">{stat.value}</div>
                            <div className="text-xs text-gray-400">{stat.title}</div>
                        </div>
                    );
                })}
            </div>
            
            {/* Event Logs */}
            <h3 className="text-sm font-medium text-white mb-3 flex items-center">
                <heroIconsMap.HiClock className="w-4 h-4 mr-1 text-[#9C6FE4]" />
                System Events
            </h3>
            <div className="space-y-2">
                {eventLogs.map(event => (
                    <div key={event.id} className="bg-gradient-to-r from-[#35323b] to-[#322f37] p-3 rounded-md hover:from-[#3a3741] hover:to-[#36333c] transition-all shadow-sm">
                        <div className="flex items-start">
                            <div className="mr-3 mt-0.5">
                                {getEventIcon(event.type)}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-white">{event.message}</p>
                                <p className="text-xs text-gray-400 mt-1">{event.timestamp}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {/* Actions */}
            <div className="mt-4 pt-4 border-t border-[#35323b] flex justify-between">
                <button className="px-3 py-1.5 bg-gradient-to-r from-[#35323b] to-[#2d2a33] hover:from-[#3a3741] hover:to-[#322e39] text-sm rounded-md flex items-center shadow-sm transition-all">
                    <heroIconsMap.HiArrowPath className="w-4 h-4 mr-2" />
                    Refresh Stats
                </button>
                <button className="px-3 py-1.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-sm rounded-md flex items-center shadow-sm transition-all">
                    <heroIconsMap.HiShieldExclamation className="w-4 h-4 mr-2" />
                    View Alerts
                </button>
            </div>
        </div>
    );
}