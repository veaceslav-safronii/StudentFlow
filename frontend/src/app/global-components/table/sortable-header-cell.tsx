import React from "react";

type SortableHeaderCellProps = {
  label: string;
  icon?: React.ElementType;
  onClick?: () => void;
};

export default function SortableHeaderCell({
  label,
  icon: Icon,
  onClick,
}: SortableHeaderCellProps) {
  return (
    <th className="py-2 px-3">
      <div className="flex w-fit items-center font-normal cursor-pointer" onClick={onClick}>
        <span>
          {label}
        </span>
        {Icon && (
          <Icon
            className="ml-2 text-white w-3.5 h-4"
          />
        )}
      </div>
    </th>
  );
}
