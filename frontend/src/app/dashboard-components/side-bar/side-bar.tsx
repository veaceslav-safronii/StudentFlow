import React from 'react';
import { getSectionsForRole, UserRole } from "src/app/dashboard-components/utils";
import SideBarSection from "./side-bar-section";

type SideBarProps = {
  setCurrentSection: (section: string) => void;
  setCurrentSectionItem: (item: string) => void;
  currentSectionItem: string;
  userRole: UserRole;
};

export default function SideBar({
  setCurrentSection, 
  setCurrentSectionItem, 
  currentSectionItem, 
  userRole = UserRole.STUDENT // Default to student if no role provided
}: SideBarProps) {
    // Get sections specific to the user's role
    const roleSections = getSectionsForRole(userRole);
    
    const sectionsListItems = Object.entries(roleSections).map(
        ([sectionKey, sectionValue]) => (
            <SideBarSection
                key={sectionKey}
                section={sectionKey}
                items={sectionValue}
                setCurrentSection={setCurrentSection}
                setCurrentSectionItem={setCurrentSectionItem}
                currentSectionItem={currentSectionItem}
            />
        )
    );

    return (
        <aside id="logo-sidebar" className="fixed top-0 left-0 z-0 w-64 h-screen pt-20 transition-transform -translate-x-full border-r sm:translate-x-0 bg-[#26232C] border-[#26232C]" aria-label="Sidebar">
            <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-[#26232C]">
                <ul>
                    {sectionsListItems}
                </ul>
            </div>
        </aside>
    );
}