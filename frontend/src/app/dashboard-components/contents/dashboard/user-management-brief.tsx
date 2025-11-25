import { heroIconsMap } from '@/public/icons';
import Link from 'next/link';
import { useState } from 'react';

type UserManagementBriefProps = {
  limited?: boolean;
};

export default function UserManagementBrief({ limited = false }: UserManagementBriefProps) {
    const [activeTab, setActiveTab] = useState('recent');
    
    // Mock data
    const recentUsers = [
        { id: 1, name: "Maria Johnson", email: "maria.johnson_stud@studentflow.com", role: "STUDENT", date: "May 24, 2025" },
        { id: 2, name: "David Chen", email: "david.chen_stud@studentflow.com", role: "STUDENT", date: "May 23, 2025" },
        { id: 3, name: "Sarah Wilson", email: "sarah.wilson_stud@studentflow.com", role: "STUDENT", date: "May 23, 2025" },
        { id: 4, name: "Robert Garcia", email: "robert.garcia_prof@studentflow.com", role: "PROFESSOR", date: "May 22, 2025" },
    ];
    
    const pendingApprovals = [
        { id: 5, name: "James Smith", email: "james.smith_stud@studentflow.com", role: "STUDENT", date: "May 25, 2025" },
        { id: 6, name: "Emily Brown", email: "emily.brown_assist@studentflow.com", role: "ASSISTANT", date: "May 24, 2025" },
        { id: 7, name: "Michael Davis", email: "michael.davis_sec@studentflow.com", role: "SECRETARY", date: "May 23, 2025" },
    ];
    
    // Determine which data to display based on active tab
    const displayData = activeTab === 'recent' ? recentUsers : pendingApprovals;
    
    // Role badge color
    const getRoleBadgeColor = (role: string) => {
        switch(role) {
            case "ADMIN": return "bg-gradient-to-r from-red-600 to-red-700";
            case "PROFESSOR": return "bg-gradient-to-r from-blue-600 to-blue-700";
            case "ASSISTANT": return "bg-gradient-to-r from-green-600 to-green-700";
            case "SECRETARY": return "bg-gradient-to-r from-purple-600 to-purple-700";
            case "STUDENT": return "bg-gradient-to-r from-gray-600 to-gray-700";
            default: return "bg-gradient-to-r from-gray-600 to-gray-700";
        }
    };

    return (
        <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md border-t border-[#35323b]">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-white flex items-center">
                    <heroIconsMap.HiUserGroup className="w-5 h-5 mr-2 text-[#9C6FE4]" />
                    {limited ? "Recent Students" : "User Management"}
                </h2>
                <Link href="#" className="text-sm text-[#9C6FE4] hover:text-[#b48deb] transition-colors hover:underline flex items-center">
                    View All <heroIconsMap.HiChevronRight className="w-4 h-4 ml-1" />
                </Link>
            </div>
            
            {!limited && (
                <div className="flex space-x-1 mb-4 bg-[#35323b]/50 rounded-md p-1">
                    <button 
                        className={`flex-1 py-2 px-3 text-sm rounded-md transition ${
                            activeTab === 'recent' 
                                ? 'bg-gradient-to-r from-[#9C6FE4]/90 to-[#8959df]/90 text-white shadow-md' 
                                : 'hover:bg-[#423d4a]/70 text-gray-400'
                        }`}
                        onClick={() => setActiveTab('recent')}
                    >
                        Recent Users
                    </button>
                    <button 
                        className={`flex-1 py-2 px-3 text-sm rounded-md transition ${
                            activeTab === 'pending' 
                                ? 'bg-gradient-to-r from-[#9C6FE4]/90 to-[#8959df]/90 text-white shadow-md' 
                                : 'hover:bg-[#423d4a]/70 text-gray-400'
                        }`}
                        onClick={() => setActiveTab('pending')}
                    >
                        Pending Approvals {pendingApprovals.length > 0 && (
                            <span className="ml-1 px-1.5 py-0.5 bg-white text-[#9C6FE4] rounded-full text-xs font-bold">
                                {pendingApprovals.length}
                            </span>
                        )}
                    </button>
                </div>
            )}
            
            <div className="space-y-3">
                {displayData.map(user => (
                    <div key={user.id} 
                         className="bg-gradient-to-r from-[#35323b] to-[#322f37] p-4 rounded-md hover:from-[#3a3741] hover:to-[#36333c] transition-all shadow-sm border-l-2 border-[#9C6FE4]/50">
                        <div className="flex justify-between">
                            <div>
                                <h3 className="font-medium text-white">{user.name}</h3>
                                <p className="text-sm text-gray-400">{user.email}</p>
                            </div>
                                <span 
                                    className={`text-xs px-4 py-0.5 rounded-full text-white shadow-sm flex items-center justify-center ${getRoleBadgeColor(user.role)}`}
                                >
                                    {user.role}
                                </span>
                        </div>
                        <div className="flex justify-between items-center mt-3 text-sm">
                            <span className="text-gray-400 flex items-center">
                                <heroIconsMap.HiClock className="w-3 h-3 mr-1" />
                                {user.date}
                            </span>
                            {activeTab === 'pending' && !limited ? (
                                <div className="flex space-x-2">
                                    <button className="px-3 py-1  bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-xs rounded-md shadow-sm transition-all">
                                        Approve
                                    </button>
                                    <button className="px-3 py-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-xs rounded-md shadow-sm transition-all">
                                        Deny
                                    </button>
                                </div>
                            ) : (
                                <button className="px-3 py-1 text-gray-300 bg-gradient-to-r from-[#35323b] to-[#2d2a33] hover:from-[#3a3741] hover:to-[#322e39] text-xs rounded-md shadow-sm transition-all">
                                    View Profile
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            
            {!limited && (
                <div className="mt-4 pt-4 border-t border-[#35323b]">
                    <div className="flex justify-between">
                        <button className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white text-sm rounded-md flex items-center shadow-sm transition-all">
                            <heroIconsMap.HiUserPlus className="w-4 h-4 mr-2" />
                            Add User
                        </button>
                        <button className="px-4 py-2 bg-gradient-to-r from-[#35323b] to-[#2d2a33] hover:from-[#3a3741] hover:to-[#322e39] text-sm rounded-md flex items-center shadow-sm transition-all">
                            <heroIconsMap.HiDocumentText className="w-4 h-4 mr-2" />
                            Export Users
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}