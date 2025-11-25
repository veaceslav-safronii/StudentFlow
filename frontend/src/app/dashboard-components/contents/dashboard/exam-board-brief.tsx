import { useMemo, useState } from 'react';
import { tablerIconMap, heroIconsMap } from '@/public/icons'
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
        className={`text-xs font-medium py-1 px-3 rounded-xs inline-block text-center min-w-[100px]
        ${value === "Completed" ? "bg-green-600 text-white" : "bg-gray-700 text-gray-300"}`}
      >
        {value}
      </span>
    ),
  },
];

const data: ExamItem[] = [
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
];

export default function ExamBoardBrief() {
  const ClipboardIconComponent = heroIconsMap["HiClipboardDocumentList"];

  return (
    <div className=" text-white h-full flex flex-col">
      <SectionHeader
          icon={ClipboardIconComponent}
          title={"Exam Board"}
          viewAllPath={"#"}
      />
      <Table columns={columns} data={data} />
    </div>
  );
}
