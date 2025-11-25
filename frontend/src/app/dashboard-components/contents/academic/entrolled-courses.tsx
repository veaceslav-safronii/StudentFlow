import { useState, useMemo } from 'react';
import { heroIconsMap, tablerIconMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';
import Table from 'src/app/global-components/table/table';
import { Column } from 'src/app/global-components/table/types';

type EnrolledCourse = {
  id: string;
  courseName: string;
  courseCode: string;
  professor: string;
  days: string;
  time: string;
  location: string;
  credits: number;
  progress: number;
};

const courses: EnrolledCourse[] = [
  {
    id: "course-1",
    courseName: "Graphic Fundamentals",
    courseCode: "ART101",
    professor: "Prof. Smith",
    days: "Monday & Wednesday",
    time: "9:00 AM - 10:30 AM",
    location: "Design Studio A",
    credits: 3,
    progress: 65,
  },
  {
    id: "course-2",
    courseName: "Advanced Web Design",
    courseCode: "ITD201",
    professor: "Dr. Johnson",
    days: "Tuesday & Thursday",
    time: "1:30 PM - 3:00 PM",
    location: "Computer Lab 3",
    credits: 4,
    progress: 42,
  },
  {
    id: "course-3",
    courseName: "User Experience Research",
    courseCode: "UXD301",
    professor: "Prof. Davis",
    days: "Monday & Saturday",
    time: "11:00 AM - 12:30 PM",
    location: "Design Lab 2",
    credits: 3,
    progress: 78,
  },
  {
    id: "course-4",
    courseName: "3D Animation Techniques",
    courseCode: "ANI301",
    professor: "Dr. Martinez",
    days: "Wednesday",
    time: "2:00 PM - 5:00 PM",
    location: "Animation Studio",
    credits: 4,
    progress: 35,
  },
  {
    id: "course-5",
    courseName: "Typography Basics",
    courseCode: "TYP101",
    professor: "Prof. Wilson",
    days: "Friday",
    time: "10:00 AM - 12:00 PM",
    location: "Design Studio C",
    credits: 2,
    progress: 90,
  },
  {
    id: "course-6",
    courseName: "Design History",
    courseCode: "ART203",
    professor: "Dr. Anderson",
    days: "Tuesday & Thursday",
    time: "9:00 AM - 10:30 AM",
    location: "Lecture Hall B",
    credits: 3,
    progress: 55,
  },
  {
    id: "course-7",
    courseName: "Digital Illustration",
    courseCode: "ART305",
    professor: "Prof. Ramirez",
    days: "Monday & Wednesday",
    time: "3:00 PM - 4:30 PM",
    location: "Digital Arts Lab",
    credits: 3,
    progress: 67,
  },
];

const columns: Column<EnrolledCourse>[] = [
  { 
    key: "courseCode", 
    label: "Code", 
    sortable: true 
  },
  { 
    key: "courseName", 
    label: "Course", 
    sortable: true 
  },
  { 
    key: "professor", 
    label: "Professor", 
    sortable: true 
  },
  { 
    key: "days", 
    label: "Days", 
    sortable: false 
  },
  { 
    key: "time", 
    label: "Time", 
    sortable: false 
  },
  { 
    key: "location", 
    label: "Location", 
    sortable: true 
  },
  { 
    key: "credits", 
    label: "Credits", 
    sortable: true 
  },
  {
    key: "progress",
    label: "Progress",
    sortable: true,
    render: (value) => (
      <div className="flex items-center gap-2">
        <div className="w-24 bg-gray-700 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${
              value >= 75 ? "bg-green-600" : 
              value >= 50 ? "bg-blue-600" : 
              value >= 25 ? "bg-yellow-600" : "bg-red-600"
            }`}
            style={{ width: `${value}%` }}
          ></div>
        </div>
        <span>{value}%</span>
      </div>
    ),
  },
];

export default function EnrolledCourses() {
  const BookOpenIconComponent = heroIconsMap["HiBookOpen"];
  const UserIconComponent = heroIconsMap["HiUser"];
  const CalendarIconComponent = heroIconsMap["HiCalendarDays"];
  const ClockIconComponent = heroIconsMap["HiClock"];
  const MapPinIconComponent = heroIconsMap["HiMapPin"];
  const DocumentIcon = heroIconsMap["HiDocument"];
  const ChartBarIcon = heroIconsMap["HiChartBar"];
  
  const [view, setView] = useState<"card" | "table">("card");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCourse, setSelectedCourse] = useState<EnrolledCourse | null>(null);
  
  const filteredCourses = useMemo(() => {
    if (!searchTerm.trim()) return courses;
    
    const term = searchTerm.toLowerCase().trim();
    return courses.filter(course => 
      course.courseName.toLowerCase().includes(term) ||
      course.courseCode.toLowerCase().includes(term) ||
      course.professor.toLowerCase().includes(term) ||
      course.location.toLowerCase().includes(term)
    );
  }, [searchTerm]);
  
  const handleCourseClick = (course: EnrolledCourse) => {
    setSelectedCourse(course);
  };
  
  return (
    <div className="flex flex-col gap-6 mx-8 text-white">
      <SectionHeader
        icon={BookOpenIconComponent}
        title="Enrolled Courses"
      />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div className="flex gap-2">
          <button 
            onClick={() => setView("card")}
            className={`px-4 py-2 rounded-md text-sm ${view === "card" ? 
              "bg-[#35323b] border border-white" : "bg-[#26232C]"}`}
          >
            Card View
          </button>
          <button 
            onClick={() => setView("table")}
            className={`px-4 py-2 rounded-md text-sm ${view === "table" ? 
              "bg-[#35323b] border border-white" : "bg-[#26232C]"}`}
          >
            Table View
          </button>
        </div>
        <div className="w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search courses..."
            className="bg-[#26232C] px-4 py-2 rounded-md text-sm w-full sm:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {view === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div 
              key={course.id} 
              className="relative flex flex-col cursor-pointer"
              onClick={() => handleCourseClick(course)}
            >
              {/* background layers */}
              <div className="absolute top-1 left-1 w-full h-full rounded-md border border-[#f4f4f4]/85 z-0"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-[#35323b] rounded-sm z-1"></div>

              {/* foreground card */}
              <div className="relative z-1 bg-[#f4f4f4]/85 rounded-sm p-4 space-y-3 shadow-md h-full flex-col justify-between">
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-sm text-[#0C1E33] border-b border-gray-300 pb-1">
                    {course.courseName}
                  </h4>
                  <span className="font-bold text-sm bg-[#35323b] text-white px-2 py-1 rounded">
                    {course.courseCode}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0C1E33]">
                  <UserIconComponent className="mr-2 text-[#0C1E33] w-5 h-5"/>
                  <span>{course.professor}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0C1E33]">
                  <CalendarIconComponent className="mr-2 text-[#0C1E33] w-5 h-5"/>
                  <span>{course.days}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0C1E33]">
                  <ClockIconComponent className="mr-2 text-[#0C1E33] w-5 h-5"/>
                  <span>{course.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0C1E33]">
                  <MapPinIconComponent className="mr-2 text-[#0C1E33] w-5 h-5"/>
                  <span>{course.location}</span>
                </div>
                <div className="mt-2">
                  <div className="text-xs text-[#0C1E33] mb-1">Course Progress</div>
                  <div className="w-full bg-gray-300 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${
                        course.progress >= 75 ? "bg-green-600" : 
                        course.progress >= 50 ? "bg-blue-600" : 
                        course.progress >= 25 ? "bg-yellow-600" : "bg-red-600"
                      }`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-right mt-1 text-[#0C1E33]">{course.progress}%</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#26232C] p-6 rounded-md">
          {filteredCourses.length > 0 ? (
            <Table columns={columns} data={filteredCourses} />
          ) : (
            <div className="text-center py-8 text-gray-400">
              No courses found matching your criteria.
            </div>
          )}
        </div>
      )}
      
      {selectedCourse && (
        <div className="bg-[#26232C] p-6 rounded-md mt-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Course Details: {selectedCourse.courseCode} - {selectedCourse.courseName}</h3>
            <button 
              className="text-sm bg-[#35323b] hover:bg-[#45424b] px-3 py-1 rounded-md"
              onClick={() => setSelectedCourse(null)}
            >
              Close
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-md font-medium mb-3 flex items-center">
                <UserIconComponent className="mr-2 w-5 h-5"/>
                Instructor Information
              </h4>
              <div className="bg-[#35323b] p-4 rounded-md">
                <p className="mb-2"><strong>Name:</strong> {selectedCourse.professor}</p>
                <p className="mb-2"><strong>Office Hours:</strong> Monday-Friday, 2:00 PM - 4:00 PM</p>
                <p><strong>Email:</strong> {selectedCourse.professor.split(' ')[1].toLowerCase()}@university.edu</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-md font-medium mb-3 flex items-center">
                <DocumentIcon className="mr-2 w-5 h-5"/>
                Course Information
              </h4>
              <div className="bg-[#35323b] p-4 rounded-md">
                <p className="mb-2"><strong>Credits:</strong> {selectedCourse.credits}</p>
                <p className="mb-2"><strong>Prerequisites:</strong> None</p>
                <p><strong>Next Class:</strong> {selectedCourse.days.split('&')[0].trim()}, {selectedCourse.time.split('-')[0].trim()}</p>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <h4 className="text-md font-medium mb-3 flex items-center">
                <ChartBarIcon className="mr-2 w-5 h-5"/>
                Course Progress
              </h4>
              <div className="bg-[#35323b] p-4 rounded-md">
                <div className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span>Overall Progress</span>
                    <span>{selectedCourse.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${
                        selectedCourse.progress >= 75 ? "bg-green-600" : 
                        selectedCourse.progress >= 50 ? "bg-blue-600" : 
                        selectedCourse.progress >= 25 ? "bg-yellow-600" : "bg-red-600"
                      }`}
                      style={{ width: `${selectedCourse.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Assignments</span>
                      <span>80%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Quizzes</span>
                      <span>65%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "65%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Midterm Exam</span>
                      <span>70%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "70%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Project Work</span>
                      <span>85%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-[#26232C] p-6 rounded-md mt-2">
        <h3 className="text-lg font-medium mb-4">Academic Information</h3>
        <div className="text-[#AAAAAA] text-sm">
          <p className="mb-2">You are currently enrolled in <strong>{courses.length} courses</strong> for a total of <strong>{courses.reduce((acc, course) => acc + course.credits, 0)} credits</strong> this semester.</p>
          <p className="mb-2">The add/drop period ends on <strong>September 15, 2024</strong>.</p>
          <p>For assistance with course registration or schedule changes, please contact your academic advisor or the registrar's office.</p>
        </div>
      </div>
    </div>
  );
}