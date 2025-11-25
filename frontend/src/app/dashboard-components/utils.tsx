import Dashboard from './contents/dashboard/dashboard';

import Schedule from './contents/academic/schedule';
import ExamBoard from './contents/academic/exam-board';
import GradeReport from './contents/academic/grade-report';
import EnrolledCourses from './contents/academic/entrolled-courses';
import Resources from './contents/academic/resources';

import Certificates from './contents/administrative/certificates';
import Announcements from './contents/administrative/announcements';

// Import professor-specific components
import GradeManagement from './contents/professor/grade-management';
import CourseManagement from './contents/professor/course-management';

// Import admin-specific components
import UserManagement from './contents/admin/user-management';
import SystemSettings from './contents/admin/system-settings';

// Import secretary-specific components
import CertificateManagement from './contents/secretary/certificate-management';
import StudentEnrollment from './contents/secretary/student-enrollment';
import CertifiticateManagement from './contents/secretary/certificate-management';
import AcademicCalendar from './contents/secretary/academic-calendar';

export enum Sections {
    Dashboard = "",
    Academic = "ACADEMIC",
    Administrative = "ADMINISTRATIVE",
    ProfessorTools = "PROFESSOR TOOLS",
    AdminTools = "ADMIN TOOLS",
    SecretaryTools = "SECRETARY TOOLS",
    Settings = "SETTINGS"
}

export enum UserRole {
    ADMIN = "ADMIN",
    PROFESSOR = "PROFESSOR",
    ASSISTANT = "ASSISTANT",
    SECRETARY = "SECRETARY",
    STUDENT = "STUDENT"
}

// Common sections for all users
const commonSections = {
  [Sections.Dashboard]: {
    Dashboard: { icon: "HiHome", component: Dashboard }
  },
  // [Sections.Settings]: {
  //   Profile: { icon: "HiUser", component: () => <div>Profile Settings</div> },
  //   Preferences: { icon: "HiCog", component: () => <div>User Preferences</div> }
  // }
};

// Student-specific sections
const studentSections = {
  [Sections.Academic]: {
    Schedule: { icon: "HiCalendar", component: Schedule },
    ExamBoard: { icon: "HiClipboardDocumentList", component: ExamBoard },
    GradeReport: { icon: "HiChartBar", component: GradeReport },
    EnrolledCourses: { icon: "HiBookOpen", component: EnrolledCourses },
    Resources: { icon: "HiFolderOpen", component: Resources }
  },
  [Sections.Administrative]: {
    Certificates: { icon: "HiDocumentText", component: Certificates },
    Announcements: { icon: "HiBellAlert", component: Announcements },
  }
};

// Professor-specific sections
const professorSections = {
  [Sections.Academic]: {
    Schedule: { icon: "HiCalendar", component: Schedule },
    Resources: { icon: "HiFolderOpen", component: Resources }
  },
  [Sections.ProfessorTools]: {
    GradeManagement: { icon: "HiAcademicCap", component: GradeManagement },
    CourseManagement: { icon: "HiBookOpen", component: CourseManagement },
    Announcements: { icon: "HiBellAlert", component: Announcements },
  }
};

// Admin-specific sections
const adminSections = {
  [Sections.AdminTools]: {
    UserManagement: { icon: "HiUsers", component: UserManagement },
    SystemSettings: { icon: "HiCog6Tooth", component: SystemSettings },
    Announcements: { icon: "HiBellAlert", component: Announcements },
  }
};

// Secretary-specific sections
const secretarySections = {
  [Sections.Academic]: {
    AcademicCalendar: { icon: "HiCalendarDays", component: AcademicCalendar },
  },
  [Sections.SecretaryTools]: {
    CertificateManagement: { icon: "HiDocumentCheck", component: CertificateManagement },
    StudentEnrollment: { icon: "HiUserPlus", component: StudentEnrollment },
    Announcements: { icon: "HiBellAlert", component: Announcements },
  },
};

// Function to get sections based on user role
export const getSectionsForRole = (role: UserRole) => {
  switch(role) {
    case UserRole.ADMIN:
      return {...commonSections, ...adminSections};
    case UserRole.PROFESSOR:
      return {...commonSections, ...professorSections};
    case UserRole.ASSISTANT:
      return {...commonSections, ...professorSections}; // Assistants see the same as professors
    case UserRole.SECRETARY:
      return {...commonSections, ...secretarySections};
    case UserRole.STUDENT:
    default:
      return {...commonSections, ...studentSections};
  }
};

// Legacy export for backward compatibility
export const sectionsData = {...commonSections, ...studentSections};