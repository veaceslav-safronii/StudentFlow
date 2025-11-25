import { heroIconsMap } from '@/public/icons';
import Link from 'next/link';

export default function GradeManagementBrief() {
    const pendingTasks = [
        { id: 1, course: "UXD301", task: "Midterm Projects", count: 18, dueDate: "May 30" },
        { id: 2, course: "ART305", task: "Final Submissions", count: 12, dueDate: "June 5" },
        { id: 3, course: "TYP102", task: "Weekly Assignments", count: 35, dueDate: "May 29" }
    ];

    return (
        <div className="bg-[#26232C] p-6 rounded-md h-full">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-white">Grading Tasks</h2>
                <Link href="#" className="text-sm text-[#9C6FE4] hover:underline flex items-center">
                    All Tasks <heroIconsMap.HiChevronRight className="w-4 h-4 ml-1" />
                </Link>
            </div>
            <div className="space-y-3">
                {pendingTasks.map(task => (
                    <div key={task.id} className="bg-[#35323b] p-4 rounded-md hover:bg-[#3a3741] transition-colors">
                        <div className="flex justify-between">
                            <div>
                                <span className="text-sm text-gray-400">{task.course}</span>
                                <h3 className="font-medium text-white">{task.task}</h3>
                            </div>
                            <div className="flex items-center bg-[#423d4a] px-2 py-1 rounded">
                                <span className="text-xs text-gray-300">Due: {task.dueDate}</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                            <span className="text-sm text-gray-400">{task.count} submissions</span>
                            <button className="px-3 py-1.5 text-gray-300 bg-[#26232C] text-xs rounded-md hover:bg-[#2d2a32]">
                                Grade Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}