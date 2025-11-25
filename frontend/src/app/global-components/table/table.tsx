import { useMemo, useState } from 'react';
import { tablerIconMap } from '@/public/icons'
import SortableHeaderCell from './sortable-header-cell';
import { Column } from "./types";

type TableProps<T> = {
  columns: Column<T>[];
  data: T[];
};

export default function Table<T extends Record<string, any>>({ columns, data }: TableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedRows = useMemo(() => {
    if (!sortKey) {
        return data;
    }

    return [...data].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (sortKey === 'date') {
        const parseDate = (dateStr: string) => {
          const [day, month, year] = dateStr.split(" ");
          return new Date(`${month} ${day}, ${year}`);
        };
        const dateA = parseDate(aValue);
        const dateB = parseDate(bValue);
        return sortOrder === 'asc'
          ? dateA.getTime() - dateB.getTime()
          : dateB.getTime() - dateA.getTime();
      }

      if (sortKey === 'time') {
        const parseTime = (timeStr: string) => {
          const [hours, minutes] = timeStr.split(":").map(Number);
          return hours * 60 + minutes;
        };
        const timeA = parseTime(aValue);
        const timeB = parseTime(bValue);
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      }

      if (aValue === bValue) return 0;
      if (sortOrder === "asc") return aValue > bValue ? 1 : -1;
      return aValue < bValue ? 1 : -1;
    });
  }, [data, sortKey, sortOrder]);

  const ArrowsIconComponent = tablerIconMap["TbArrowsUpDown"];

  return (
    <div className="w-full rounded-sm flex-grow overflow-auto bg-[#26232C]">
        <table className="w-full h-full text-sm text-left">
            <thead>
                <tr className="text-white border-b border-[#35323b]">
                    {columns.map((col) => (
                    <SortableHeaderCell
                        key={String(col.key)}
                        label={col.label}
                        icon={col.sortable ? ArrowsIconComponent : undefined}
                        onClick={col.sortable ? () => handleSort(col.key) : undefined}
                    />
                    ))}
                </tr>
            </thead>
            <tbody>
            {sortedRows.map((row, idx) => (
                <tr key={idx}
                    className="odd:text-[#AAAAAA] hover:bg-[#3e3b44] transition"
                >
                    {columns.map((col) => (
                        <td className="py-2 px-3" key={String(col.key)}>
                        {col.render ? col.render(row[col.key], row) : row[col.key]}
                        </td>
                    ))}
                </tr>
            ))}
            </tbody>
        </table>
    </div>
  );
}
