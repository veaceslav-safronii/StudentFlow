'use client'

import './styles/globals.css'
import SideBar from './dashboard-components/side-bar/side-bar'
import NavBar from './dashboard-components/nav-bar'
import Contents from './dashboard-components/contents'
import { getSectionsForRole, UserRole, Sections } from './dashboard-components/utils'
import { useAuthRedirect } from "./auth-check/useAuthRedirect"
import { useState, useEffect } from 'react'
import Loading from "./loading"

export default function Page() {
    // Redirect user to login page if not authenticated
    useAuthRedirect();

    // State to store the user role
    const [userRole, setUserRole] = useState<UserRole>(UserRole.STUDENT);

    // Store the username and email
    const [userName, setUserName] = useState("Student User");
    const [userEmail, setUserEmail] = useState("contact@studentflow.com");
    
    // set default section as Dashboard
    const [currentSection, setCurrentSection] = useState("");
    const [currentSectionItem, setCurrentSectionItem] = useState("Dashboard");

    const [hydrated, setHydrated] = useState(false);
    const [showLoading, setShowLoading] = useState(true);

    // Fetch user data including role
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/user', {
                    credentials: 'include'
                });
				
                if (response.ok) {
                    const userData = await response.json();
					console.log('User data fetched:', userData);
                    setUserRole(userData.role as UserRole);
                    setUserName(userData.username || "Student User");
                    setUserEmail(userData.email || "contact@studentflow.com");
                } else {
                    console.error('Failed to fetch user data for main_page:', response.statusText);
                }

            } catch (error) {
                console.error('Error fetching user data for main_page:', error);
                // setIsAuthenticated(false);
            }
        };
        
        fetchUserData();
    }, []);

    useEffect(() => {
        // simulate loading for a short time, then fade out
        const timer = setTimeout(() => {
            setShowLoading(false);
        }, 150);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        setHydrated(true);
    }, []);

    if (!hydrated) {
        return <Loading />;
    }

    return (
        <div>
            <div
                className={`
                    fixed inset-0 z-2 flex items-center justify-center bg-[#925FE2] transition-opacity duration-380
                    ${showLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                `}>
                <div className="bg-[#35323b] w-full h-full flex items-center justify-center"></div>
            </div>
            <div className="flex w-full min-h-screen bg-[#35323b]">
                <NavBar userRole={userRole} userName={userName} userEmail={userEmail} />
                <SideBar 
                    setCurrentSection={setCurrentSection} 
                    setCurrentSectionItem={setCurrentSectionItem} 
                    currentSectionItem={currentSectionItem}
                    userRole={userRole}
                />
                <Contents 
                    section={currentSection} 
                    sectionItem={currentSectionItem}
                    userRole={userRole}
                    userName={userName}
                />
            </div>
        </div>
    )
}