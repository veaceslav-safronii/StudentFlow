import { heroIconsMap } from '@/public/icons'
import SectionHeader from 'src/app/global-components/section-header';

type EnrolledCourse = {
  courseName: string;
  professor: string;
  days: string;
  time: string;
  location: string;
};

const courses: EnrolledCourse[] = [
    {
        courseName: "Graphic Fundamentals - ART101",
        professor: "Prof. Smith",
        days: "Monday & Wednesday",
        time: "9:00 AM - 10:30 AM",
        location: "Design Studio A",
    },
    {
        courseName: "Advanced Web Design - ITD201",
        professor: "Dr. Johnson",
        days: "Tuesday & Thursday",
        time: "1:30 PM - 3:00 PM",
        location: "Computer Lab 3",
    },
    {
        courseName: "User Experience Research - UXD301",
        professor: "Prof. Davis",
        days: "Monday & Saturday",
        time: "11:00 AM - 12:30 AM",
        location: "Design Lab 2",
    },
    {
        courseName: "3D Animation Techniques - ANI301",
        professor: "Dr. Martinez",
        days: "Wednesday",
        time: "2:00 PM - 5:00 PM",
        location: "Animation Studio",
    },
    {
        courseName: "3D Animation Techniques - ANI301",
        professor: "Dr. Martinez",
        days: "Wednesday",
        time: "2:00 PM - 5:00 PM",
        location: "Animation Studio",
    },
];

export default function EnrolledCoursesBrief() {
  const BookOpenIconComponent = heroIconsMap["HiBookOpen"];
  const UserIconComponent = heroIconsMap["HiUser"];
  const CalendarIconComponent = heroIconsMap["HiCalendarDays"];
  const ClockIconComponent = heroIconsMap["HiClock"];
  const MapPinIconComponent = heroIconsMap["HiMapPin"];

  return (
    <div>
      <SectionHeader
        icon={BookOpenIconComponent}
        title={"Enrolled Courses"}
        viewAllPath={"#"}
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-y-4 gap-x-4">
        {courses.map((course, idx) => (
            <div key={idx} className="relative flex flex-col">
              {/* background layers */}
              <div className="absolute top-1 left-1 w-full h-full rounded-md border border-[#f4f4f4]/85 z-0"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-[#35323b] rounded-sm z-1"></div>

              {/* foreground card */}
              <div className="relative z-1 bg-[#f4f4f4]/85 rounded-sm p-4 space-y-3 shadow-md h-full flex-col justify-between">
                <h4 className="font-semibold text-sm text-[#0C1E33] border-b border-gray-300 pb-1">
                  {course.courseName}
                </h4>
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
              </div>
            </div>
        ))}
      </div>
    </div>
  );
}
