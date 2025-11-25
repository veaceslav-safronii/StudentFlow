"use client"

import { useState, useEffect } from 'react'
import { UserRole } from '../../utils';

const getSemesterProgress = () => {
  const semesterStart = new Date("2025-02-24");
  const semesterEnd = new Date("2025-06-01");
  const today = new Date();

  const total = semesterEnd.getTime() - semesterStart.getTime();
  const passed = today.getTime() - semesterStart.getTime();

  const progress = Math.max(0, Math.min(100, (passed / total) * 100));
  return Math.round(progress);
};

const getFormattedDate = () => {
  const today = new Date();

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "long",
    year: "numeric",
    weekday: "long",
  };

  return today.toLocaleDateString("en-GB", options);
};

// Funcție pentru a obține emoji-ul potrivit pentru fiecare rol
const getRoleEmoji = (role: UserRole): string => {
  switch (role) {
    case UserRole.ADMIN: return "⚙️";
    case UserRole.PROFESSOR: return "👨‍🏫";
    case UserRole.ASSISTANT: return "🧑‍🔬";
    case UserRole.SECRETARY: return "📋";
    case UserRole.STUDENT: return "👋";
    default: return "👋";
  }
};

type DashboardHeaderProps = {
  userName?: string;
  userRole?: UserRole;
};

export default function DashboardHeader({ 
  userName = "User", 
  userRole = UserRole.STUDENT 
}: DashboardHeaderProps) {
    const semesterProgress = getSemesterProgress();
    const [currentDate, setCurrentDate] = useState("");
    const emoji = getRoleEmoji(userRole);

    useEffect(() => {
        setCurrentDate(getFormattedDate());
    }, []);

    // Afișează progresul semestrului doar pentru studenți și profesori
    const showSemesterProgress = userRole === UserRole.STUDENT || 
                                userRole === UserRole.PROFESSOR || 
                                userRole === UserRole.ASSISTANT;

    return (
        <div className="flex justify-between items-center py-3 text-white">
            <div className="text-lg font-regular">
              {emoji} Welcome, {userName}!
              {userRole !== UserRole.STUDENT && (
                <span className="ml-2 text-sm font-normal bg-opacity-70 px-2 py-0.5 rounded-md bg-gray-700">
                  {userRole}
                </span>
              )}
            </div>
            <div className="text-md text-white">{currentDate}</div>
            {showSemesterProgress && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                    <span className="text-sm">Semester:</span>
                    <div className="relative w-32 h-2 bg-gray-200 rounded-full">
                        <div
                            className="absolute top-0 left-0 h-full bg-[#9C6FE4] rounded-full"
                            style={{ width: `${semesterProgress}%` }}
                        ></div>
                    </div>
                    <span className="text-sm">{semesterProgress}%</span>
                </div>
              </div>
            )}
        </div>
    );
}