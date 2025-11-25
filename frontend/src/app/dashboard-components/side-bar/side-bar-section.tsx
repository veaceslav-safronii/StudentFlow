import React from 'react';
import {heroIconsMap} from '@/public/icons'

type SideBarSectionProps = {
  section: string;
  items: Record<string, { icon: string; component: React.ComponentType<any> }>;
	setCurrentSection;
	setCurrentSectionItem;
	currentSectionItem;
};

function insertSpaces(name) {
  return name.replace(/([a-z])([A-Z])/g, '$1 $2');
}

const SideBarSection: React.FC<SideBarSectionProps> = ({ section, items, setCurrentSection, setCurrentSectionItem, currentSectionItem }) => (
  <div className='mb-10'>
    <div className="text-xs font-normal mb-2 text-white">{section}</div>
    <ul className="space-y-2">
      {Object.entries(items).map(([itemKey, itemValue]) => {
        const IconComponent = heroIconsMap[itemValue.icon];
				const isActive = (itemKey == currentSectionItem);

        return (
          <li key={itemKey} className="text-sm font-normal flex items-center mb-2">
            <a href="#"
							onClick={() => {
								setCurrentSection(section)
								setCurrentSectionItem(itemKey);
							}}

							className={`flex items-center pl-2 pt-3 pb-3 group w-full
								${isActive ? 'rounded-lg text-white bg-gradient-to-r from-[#433c50] border-l-5 border-[#9C6FE4] ' : 'rounded-lg text-white hover:bg-gradient-to-r from-[#322e3b]'}`}>

							{IconComponent && (
                <IconComponent className={`${isActive ? 'mr-2 text-[#9C6FE4] w-5 h-5':'mr-2 text-white w-5 h-5'}`} />
              )}
              <span className={`${isActive ? 'text-[#9C6FE4] ms-3' :'text-white ms-3'}`}>{insertSpaces(itemKey)}</span>
            </a>
          </li>
        );
      })}
    </ul>
  </div>
);

export default SideBarSection;
