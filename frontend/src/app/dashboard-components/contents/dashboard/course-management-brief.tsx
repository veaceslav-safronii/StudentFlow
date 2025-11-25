import { heroIconsMap } from '@/public/icons';
import Link from 'next/link';

export default function CourseManagementBrief() {
    const courses = [
        { id: "c1", code: "UXD301", name: "UX/UI Design Principles", students: 28, nextSession: "Today, 10:00 AM" },
        { id: "c2", code: "ART305", name: "Digital Illustration Advanced", students: 22, nextSession: "Tomorrow, 2:00 PM" },
        { id: "c3", code: "TYP102", name: "Typography Basics", students: 35, nextSession: "Wednesday, 3:30 PM" },
    ];

    return (
        <div className="bg-[#26232C] p-6 rounded-md">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-white">Your Courses</h2>
                <Link href="#" className="text-sm text-[#9C6FE4] hover:underline flex items-center">
                    View All <heroIconsMap.HiChevronRight className="w-4 h-4 ml-1" />
                </Link>
            </div>
            <div className="space-y-3">
                {courses.map(course => (
                    <div key={course.id} className="bg-[#35323b] p-4 rounded-md hover:bg-[#3a3741] transition-colors">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-medium text-white">{course.code}: {course.name}</h3>
                                <p className="text-sm text-gray-400 mt-1">{course.students} students enrolled</p>
                            </div>
                            <span className="text-xs bg-[#423d4a] px-2 py-1 rounded text-gray-300">
                                {course.nextSession}
                            </span>
                        </div>
                        <div className="flex mt-3 gap-2">
                            <button className="px-3 py-1.5 text-gray-300 bg-[#26232C] text-xs rounded-md hover:bg-[#2d2a32]">
                                Grade Assignments
                            </button>
                            <button className="px-3 py-1.5 text-gray-300 bg-[#26232C] text-xs rounded-md hover:bg-[#2d2a32]">
                                Course Materials
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}