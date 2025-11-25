import { heroIconsMap } from '@/public/icons'
import SectionHeader from 'src/app/global-components/section-header';
import Table from 'src/app/global-components/table/table';
import { Column } from 'src/app/global-components/table/types';

type ScheduleItem = {
    time: string;
    course: string;
};

const columns: Column<ScheduleItem>[] = [
  { key: "time", label: "Time", sortable: true },
  { key: "course", label: "Course", sortable: true },
];

const data: ScheduleItem[] = [
  { time: "8:00", course: "UX/UI Design Principles" },
  { time: "10:00", course: "Digital Illustration" },
  { time: "12:00", course: "UX/UI Design Principles" },
  { time: "14:00", course: "History of Design Essay" },
  { time: "16:00", course: "Product Design Prototype" },
  { time: "18:00", course: "Color Theory and Applications" },
];

export default function ScheduleBrief() {
    const CalendarIconComponent = heroIconsMap["HiCalendar"];

    return (
        <div className="text-white h-full flex flex-col">
            <SectionHeader
                icon={CalendarIconComponent}
                title={"Schedule"}
                viewAllPath={"#"}
            />
            <Table columns={columns} data={data} />
        </div>
    );
}
