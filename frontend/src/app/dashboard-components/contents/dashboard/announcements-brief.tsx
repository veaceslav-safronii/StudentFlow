import { heroIconsMap } from '@/public/icons';
import Link from 'next/link';
import { useState } from 'react';

type AnnouncementsBriefProps = {
    isEditable?: boolean;
};

export default function AnnouncementsBrief({ isEditable = false }: AnnouncementsBriefProps) {
    const [newAnnouncement, setNewAnnouncement] = useState("");
    const [showNewForm, setShowNewForm] = useState(false);

    // Mock data
    const announcements = [
        {
            id: 1,
            title: "End of Semester Exam Schedule",
            content: "The exam schedule for the Spring 2025 semester has been published. Please check your student portal for your personal schedule.",
            date: "May 25, 2025",
            author: "Academic Office",
            important: true
        },
        {
            id: 2,
            title: "Campus-wide Internet Maintenance",
            content: "On May 30, 2025, from 2:00 AM to 5:00 AM, there will be scheduled maintenance of campus internet infrastructure.",
            date: "May 24, 2025",
            author: "IT Department",
            important: false
        },
        {
            id: 3,
            title: "Library Extended Hours During Finals",
            content: "The university library will extend its hours from May 27 to June 5, remaining open until 2:00 AM to support students during finals.",
            date: "May 22, 2025",
            author: "University Library",
            important: false
        }
    ];

    const handleSubmitAnnouncement = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would add the new announcement to your data
        console.log("New announcement:", newAnnouncement);
        setNewAnnouncement("");
        setShowNewForm(false);
    };

    return (
        <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md border-t border-[#35323b]">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-white flex items-center">
                    <heroIconsMap.HiBellAlert className="w-5 h-5 mr-2 text-[#9C6FE4]" />
                    Recent Announcements
                </h2>
                {isEditable && (
                    <button 
                        className="text-sm text-[#9C6FE4] hover:text-[#b48deb] transition-colors hover:underline flex items-center"
                        onClick={() => setShowNewForm(!showNewForm)}
                    >
                        {showNewForm ? "Cancel" : "New Announcement"}
                        {!showNewForm && <heroIconsMap.HiPlus className="w-4 h-4 ml-1" />}
                    </button>
                )}
                {!isEditable && (
                    <Link href="#" className="text-sm text-[#9C6FE4] hover:text-[#b48deb] transition-colors hover:underline flex items-center">
                        View All <heroIconsMap.HiChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                )}
            </div>
            
            {/* New announcement form */}
            {isEditable && showNewForm && (
                <form onSubmit={handleSubmitAnnouncement} className="mb-6 bg-gradient-to-r from-[#35323b] to-[#322f37] p-4 rounded-md shadow-sm">
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-medium mb-1 text-gray-300">
                            Title
                        </label>
                        <input 
                            type="text" 
                            id="title"
                            className="w-full px-3 py-2 rounded-md bg-[#26232C] text-white border border-[#35323b] focus:border-[#9C6FE4] focus:outline-none focus:ring-1 focus:ring-[#9C6FE4]/50 transition-all"
                            placeholder="Announcement title"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="content" className="block text-sm font-medium mb-1 text-gray-300">
                            Content
                        </label>
                        <textarea 
                            id="content"
                            rows={4}
                            className="w-full px-3 py-2 rounded-md bg-[#26232C] text-white border border-[#35323b] focus:border-[#9C6FE4] focus:outline-none focus:ring-1 focus:ring-[#9C6FE4]/50 transition-all"
                            placeholder="Announcement content"
                            value={newAnnouncement}
                            onChange={(e) => setNewAnnouncement(e.target.value)}
                            required
                        ></textarea>
                    </div>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center">
                            <input 
                                type="checkbox" 
                                id="important" 
                                className="w-4 h-4 rounded accent-[#9C6FE4]" 
                            />
                            <label htmlFor="important" className="text-sm ml-2 text-gray-300">
                                Mark as important
                            </label>
                        </div>
                        <button 
                            type="submit" 
                            className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white text-sm rounded-md flex items-center shadow-sm transition-all"
                        >
                            <heroIconsMap.HiPaperAirplane className="w-4 h-4 mr-2" />
                            Publish
                        </button>
                    </div>
                </form>
            )}
            
            {/* Announcements list */}
            <div className="space-y-4">
                {announcements.map(announcement => (
                    <div 
                        key={announcement.id} 
                        className={`bg-gradient-to-r from-[#35323b] to-[#322f37] p-4 rounded-md shadow-sm ${announcement.important ? 'border-l-4 border-[#9C6FE4]' : 'border-l-2 border-[#9C6FE4]/30'}`}
                    >
                        <div className="flex justify-between items-start">
                            <h3 className="font-medium text-white flex items-center">
                                {announcement.important && (
                                    <span className="inline-block mr-2">
                                        <heroIconsMap.HiExclamationCircle className="w-4 h-4 text-[#9C6FE4]" />
                                    </span>
                                )}
                                {announcement.title}
                            </h3>
                            <span className="text-xs bg-[#26232C] px-2 py-1 rounded text-gray-300 shadow-sm">
                                {announcement.date}
                            </span>
                        </div>
                        <p className="text-sm text-gray-300 mt-2">
                            {announcement.content}
                        </p>
                        <div className="flex justify-between items-center mt-3">
                            <span className="text-xs text-gray-400 flex items-center">
                                <heroIconsMap.HiUser className="w-3 h-3 mr-1" />
                                {announcement.author}
                            </span>
                            {isEditable && (
                                <div className="flex space-x-2">
                                    <button className="px-2 py-1 text-gray-300 bg-gradient-to-r from-[#35323b] to-[#2d2a33] hover:from-[#3a3741] hover:to-[#322e39] text-xs rounded-md flex items-center transition-all">
                                        <heroIconsMap.HiPencil className="w-3 h-3 mr-1" />
                                        Edit
                                    </button>
                                    <button className="px-2 py-1 bg-gradient-to-r from-[#35323b] to-[#2d2a33] hover:from-[#3a3741] hover:to-[#322e39] text-xs rounded-md flex items-center text-red-400 transition-all">
                                        <heroIconsMap.HiTrash className="w-3 h-3 mr-1" />
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}