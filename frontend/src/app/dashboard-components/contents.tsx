import Dashboard from './contents/dashboard/dashboard';
import { getSectionsForRole, UserRole } from './utils';

type ContentsProps = {
  section: string;
  sectionItem: string;
  userRole: UserRole;
  userName?: string;
};

export default function Contents({ 
  section, 
  sectionItem, 
  userRole = UserRole.STUDENT,
  userName = "Joe"
}: ContentsProps) {
    // Get the sections specific to the user's role
    const roleSections = getSectionsForRole(userRole);
    
    // Get the component to render based on section and item
    const SectionComponent = roleSections[section]?.[sectionItem]?.component;
    
    return (
        <div className="flex-1 p-4 sm:ml-64 min-h-screen bg-[#35323b]">
            <div className="p-4 mt-14">
                {SectionComponent ? 
                  <SectionComponent userRole={userRole} userName={userName} /> : 
                  <Dashboard userRole={userRole} userName={userName} />}
            </div>
        </div>
    );
}