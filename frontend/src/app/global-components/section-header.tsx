import { tablerIconMap } from '@/public/icons'

type SectionHeaderProps = {
  icon?: React.ComponentType<any>;
  title: string;
  viewAllPath?: string;
};

export default function SectionHeader({icon: IconComponent, title, viewAllPath}: SectionHeaderProps) {
    const ViewAllIconComponent = tablerIconMap["TbChevronRight"];

    return (
        <div className="flex items-center py-4.5">
            <div className="flex items-center justify-between">
                {IconComponent && (
                    <IconComponent className="mr-2 text-white w-5.5 h-5.5"/>
                )}
                <div className="text-white text-md font-regular mr-4">{title}</div>
            </div>
            <div className="flex-grow border-t-2 border-[#CED8E5]"></div>
            {viewAllPath && (
                <a href={viewAllPath} draggable="false" className="text-white flex items-center justify-between cursor-pointer hover:text-gray-300">
                    <div className="text-sm hover:no-underline whitespace-nowrap ml-4">
                        View all
                    </div>
                    {ViewAllIconComponent && (
                        <div className="ml-2">
                            <ViewAllIconComponent className="w-4 h-4 " />
                        </div>
                    )}
                </a>)
            }
        </div>
    );
}
