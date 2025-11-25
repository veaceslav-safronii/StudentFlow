import { useMemo, useState } from 'react';
import { tablerIconMap, heroIconsMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';
import Table from 'src/app/global-components/table/table';
import { Column } from 'src/app/global-components/table/types';

type ExamItem = {
  name: string;
  course: string;
  date: string;
  time: string;
  location: string;
  status: string;
};

const columns: Column<ExamItem>[] = [
  { key: "name", label: "Exams", sortable: true },
  { key: "course", label: "Course", sortable: true },
  { key: "date", label: "Date", sortable: true },
  { key: "time", label: "Time", sortable: true },
  { key: "location", label: "Location", sortable: true },
  {
    key: "status",
    label: "Status",
    sortable: true,
    render: (value) => (
      <span
        className={`text-xs font-medium py-1 px-3 rounded-md inline-block text-center min-w-[100px]
        ${value === "Completed" ? "bg-green-600 text-white" : 
          value === "Upcoming" ? "bg-blue-600 text-white" :
          value === "In Progress" ? "bg-yellow-600 text-white" : "bg-gray-700 text-gray-300"}`}
      >
        {value}
      </span>
    ),
  },
];

const examData: ExamItem[] = [
  {
    course: "ART101",
    name: "Graphic Design Fundamentals",
    date: "25 January 2024",
    time: "10:00",
    location: "Design Studio A",
    status: "Completed",
  },
  {
    course: "ART103",
    name: "Digital Illustration",
    date: "5 February 2024",
    time: "14:00",
    location: "Computer Lab 2",
    status: "Completed",
  },
  {
    course: "UXD301",
    name: "UX/UI Design Principles",
    date: "10 March 2024",
    time: "13:00",
    location: "Design Lab 1",
    status: "Upcoming",
  },
  {
    course: "ART101",
    name: "History of Design Essay",
    date: "2 April 2024",
    time: "9:45",
    location: "Lecture Hall B",
    status: "Upcoming",
  },
  {
    course: "ITD201",
    name: "Product Design Prototype",
    date: "15 May 2024",
    time: "11:15",
    location: "Prototype Lab",
    status: "Upcoming",
  },
  {
    course: "ART203",
    name: "Color Theory and Application",
    date: "8 June 2024",
    time: "14:15",
    location: "Design Studio B",
    status: "Upcoming",
  },
  {
    course: "WEB201",
    name: "Web Development Fundamentals",
    date: "20 June 2024",
    time: "10:30",
    location: "Computer Lab 1",
    status: "Upcoming",
  },
  {
    course: "UXD201",
    name: "UX Research Methods",
    date: "28 June 2024",
    time: "13:45",
    location: "UX Lab",
    status: "Upcoming",
  },
  {
    course: "TYP101",
    name: "Typography Basics",
    date: "12 July 2024",
    time: "09:00",
    location: "Design Studio C",
    status: "Upcoming",
  },
];

export default function ExamBoard() {
    const ClipboardIconComponent = heroIconsMap["HiClipboardDocumentList"];
    const [filter, setFilter] = useState<string>("all");
    const [searchTerm, setSearchTerm] = useState<string>("");

    const filteredData = useMemo(() => {
        let filtered = [...examData];
        
        // Apply status filter
        if (filter !== "all") {
            filtered = filtered.filter(exam => exam.status.toLowerCase() === filter.toLowerCase());
        }
        
        // Apply search term
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase().trim();
            filtered = filtered.filter(exam => 
                exam.name.toLowerCase().includes(term) || 
                exam.course.toLowerCase().includes(term) ||
                exam.location.toLowerCase().includes(term)
            );
        }
        
        return filtered;
    }, [filter, searchTerm]);

    return (
        <div className="flex flex-col gap-6 mx-8 text-white">
            <SectionHeader
                icon={ClipboardIconComponent}
                title="Exam Board"
            />
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
                <div className="flex gap-2">
                    <button 
                        onClick={() => setFilter("all")}
                        className={`px-4 py-2 rounded-md text-sm ${filter === "all" ? 
                            "bg-[#35323b] border border-white" : "bg-[#26232C]"}`}
                    >
                        All
                    </button>
                    <button 
                        onClick={() => setFilter("upcoming")}
                        className={`px-4 py-2 rounded-md text-sm ${filter === "upcoming" ? 
                            "bg-[#35323b] border border-white" : "bg-[#26232C]"}`}
                    >
                        Upcoming
                    </button>
                    <button 
                        onClick={() => setFilter("completed")}
                        className={`px-4 py-2 rounded-md text-sm ${filter === "completed" ? 
                            "bg-[#35323b] border border-white" : "bg-[#26232C]"}`}
                    >
                        Completed
                    </button>
                </div>
                <div className="w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search exams..."
                        className="bg-[#26232C] px-4 py-2 rounded-md text-sm w-full sm:w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            
            <div className="bg-[#26232C] p-6 rounded-md">
                {filteredData.length > 0 ? (
                    <Table columns={columns} data={filteredData} />
                ) : (
                    <div className="text-center py-8 text-gray-400">
                        No exams found matching your criteria.
                    </div>
                )}
            </div>
            
            <div className="bg-[#26232C] p-6 rounded-md mt-6">
                <h3 className="text-lg font-medium mb-4">Exam Guidelines</h3>
                <div className="text-[#AAAAAA] text-sm">
                    <ul className="list-disc list-inside space-y-2">
                        <li>Please arrive at the exam location 15 minutes before the scheduled time.</li>
                        <li>Bring your student ID card for verification purposes.</li>
                        <li>Electronic devices are not allowed unless specifically mentioned.</li>
                        <li>If you are unable to attend an exam due to illness, contact the academic office immediately.</li>
                        <li>Results for each exam will be published approximately 2 weeks after the examination date.</li>
                    </ul>
                </div>
            </div>
            
            <div className="mt-2">
                <div className="text-sm text-[#AAAAAA]">
                    <strong>Note:</strong> For any questions regarding exams, please contact the academic office at <a href="mailto:academic@example.edu" className="text-blue-400 hover:underline">academic@example.edu</a>.
                </div>
            </div>
        </div>
    );
}