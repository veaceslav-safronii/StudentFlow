import { useState, useRef, useEffect } from "react";
import { heroIconsMap } from '@/public/icons'
import { UserRole } from './utils';

type NavBarProps = {
    userRole?: UserRole;
    userName?: string;
    userEmail?: string;
};

export default function NavBar({userRole = UserRole.STUDENT, userName = "Student User", userEmail = "contact@studentflow.com" }: NavBarProps) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const UserIconComponent = heroIconsMap["HiMiniUserCircle"];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
        if (dropdownRef.current && !(dropdownRef.current as HTMLElement).contains(event.target as Node)) {
            setDropdownOpen(false);
        }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const ArrowIconComponent = heroIconsMap["HiMiniChevronDown"];

    const logoutUser = async () => {
		try {
		  const response = await fetch("http://localhost:8080/api/logout", {
			method: "POST",
			credentials: "include",
		  });
	  
		  if (response.ok) {
			console.log("Logged out successfully");
			window.location.href = "/login";
		  } else {
			console.error("Logout failed");
		  }
		} catch (error) {
		  console.error("Error during logout:", error);
		}
	};

    const getRoleBadgeColor = (role: UserRole) => {
        switch(role) {
            case UserRole.ADMIN: return "bg-red-600";
            case UserRole.PROFESSOR: return "bg-blue-600";
            case UserRole.ASSISTANT: return "bg-green-600";
            case UserRole.SECRETARY: return "bg-purple-600";
            case UserRole.STUDENT: return "bg-gray-600";
            default: return "bg-gray-600";
        }
    };

    return (
        <nav className="fixed top-0 z-2 w-full bg-white border-b border-gray-200 dark:bg-[#26232C] dark:border-gray-500">
            <div className="px-3 py-1 lg:px-5 lg:pl-3">
                <div className="flex items-center justify-between select-none">
                    <div className="flex items-center justify-start rtl:justify-end">
                        <button data-drawer-target="logo-sidebar" data-drawer-toggle="logo-sidebar" aria-controls="logo-sidebar" type="button" className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
                            <span className="sr-only">Open sidebar</span>
                            <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"></path>
                            </svg>
                        </button>
                        <a draggable="false" href="/" className="flex ms-2 md:me-24">
                            <img draggable="false" src="./dashboard/navbar/images/logo.svg" className="h-8 me-3" alt="StudentFlow" />
                        </a>
                    </div>
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setDropdownOpen((prev) => !prev)}
                            type="button"
                            className={
                                "group cursor-pointer flex items-center text-sm rounded-full p-1.5 transition " +
                                (dropdownOpen ? "bg-[#322e3b]" : " hover:bg-[#322e3b]")
                            }>
                            <span className="sr-only">Open user menu</span>
                            <div>
                                <UserIconComponent className="text-white w-9 h-9"/>
                            </div>
                            <div
                                className={
                                    "w-4 h-4 ml-1 text-gray-400 transition-opacity duration-200" +
                                    " opacity-0 group-hover:opacity-100" +
                                    (dropdownOpen ? " opacity-100" : "")
                                }
                                >
                                <ArrowIconComponent strokeWidth={1.5} className="text-white w-4 h-4" />
                            </div>
                        </button>

                        {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-56 z-50 text-base bg-white divide-y divide-gray-100 rounded-lg shadow-lg dark:bg-[#26232C] dark:divide-gray-600 transition ease-out duration-100 origin-top-right">
                            <div className="px-4 py-3" role="none">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-gray-900 dark:text-white">{userName}</p>
                                    <span className={`text-xs text-white px-2 py-1 rounded-full ${getRoleBadgeColor(userRole)}`}>
                                        {userRole}
                                    </span>
                                </div>
                                <p className="text-sm font-medium text-gray-900 truncate dark:text-gray-300">{userEmail}</p>
                            </div>
                            <ul className="py-1" role="none">
                            <li>
                                <a
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#322e3b] dark:text-gray-300 dark:hover:text-white"
                                >
                                Settings
                                </a>
                            </li>
                            
                            <li>
                                <button
                                    onClick={logoutUser}
                                    className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-[#322e3b] dark:text-gray-300 dark:hover:text-white"
                                >
                                    Log Out
                                </button>
                            </li>
                            </ul>
                        </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
