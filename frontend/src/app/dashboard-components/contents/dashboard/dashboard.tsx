import { useEffect, useState } from "react";
import DashboardHeader from "./dashboard-header";
import Banner from "./banner";
import EnrolledCoursesBrief from "./enrolled-courses-brief";
import ScheduleBrief from "./schedule-brief";
import ExamBoardBrief from "./exam-board-brief";
import { UserRole } from "../../utils";
import CourseManagementBrief from "./course-management-brief";
import GradeManagementBrief from "./grade-management-brief";
import AnnouncementsBrief from "./announcements-brief";
import UserManagementBrief from "./user-management-brief";
import SystemStatsBrief from "./system-stats-brief";
import StudentEnrollmentBrief from "./secretary/student-enrollment-brief";
import DocumentManagementBrief from "./secretary/document-management-brief";
import AcademicCalendarBrief from "./secretary/academic-calendar-brief";

type DashboardProps = {
  userRole?: UserRole;
  userName?: string;
};

const Dashboard = ({ userRole = UserRole.STUDENT, userName = "Joe" }: DashboardProps) => {
  // Definește ce componente să afișeze pentru fiecare rol
  const renderRoleSpecificContent = () => {
    switch (userRole) {
      case UserRole.ADMIN:
        return (
          <>
            <Banner
              title="Admin Dashboard"
              description="Manage users, courses, and system settings"
              type="admin"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UserManagementBrief />
              <SystemStatsBrief />
            </div>
            <AnnouncementsBrief isEditable={true} />
          </>
        );

      case UserRole.PROFESSOR:
        return (
          <>
            <Banner
              title="Professor Dashboard"
              description="Manage your courses and student grades"
              type="professor"
            />
            <CourseManagementBrief />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GradeManagementBrief />
              <ScheduleBrief />
            </div>
            <AnnouncementsBrief isEditable={true} />
          </>
        );

      case UserRole.ASSISTANT:
        return (
          <>
            <Banner
              title="Teaching Assistant Dashboard"
              description="Assist with courses and grades"
              type="assistant"
            />
            <CourseManagementBrief />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GradeManagementBrief />
              <ScheduleBrief />
            </div>
          </>
        );

      case UserRole.SECRETARY:
        return (
          <>
            <Banner
              title="Secretary Dashboard"
              description="Administrative tools and student services"
              type="secretary"
            />
            
            {/* First Row - Main Functions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StudentEnrollmentBrief />
              <DocumentManagementBrief />
            </div>
            
            {/* Second Row - Communications and Schedule */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnnouncementsBrief isEditable={true} />
              <AcademicCalendarBrief />
            </div>
          </>
        );

      case UserRole.STUDENT:
      default:
        return (
          <>
            <Banner
              title="Student Dashboard" 
              description="Welcome back to your learning journey"
              type="student"
            />
            <EnrolledCoursesBrief />
            <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-6">
              <div className="flex flex-col h-full">
                <ScheduleBrief />
              </div>
              <div className="flex flex-col h-full">
                <ExamBoardBrief />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex flex-col gap-9 mx-8">
      <DashboardHeader userName={userName} userRole={userRole} />
      {renderRoleSpecificContent()}
    </div>
  );
};

export default Dashboard;