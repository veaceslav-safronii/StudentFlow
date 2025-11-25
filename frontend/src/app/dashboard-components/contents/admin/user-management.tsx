import { useState, useEffect } from 'react';
import { heroIconsMap } from '@/public/icons';
import { Fragment } from 'react';
// Define user types
type User = {
    id: string;
    name: string;
    email: string;
    role: 'ADMIN' | 'PROFESSOR' | 'ASSISTANT' | 'SECRETARY' | 'STUDENT';
    status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
    lastLogin?: string;
    createdAt: string;
    department?: string;
};

// Filter and sort options
type SortOption = 'name' | 'role' | 'status' | 'recent';
type FilterOption = 'ALL' | 'ADMIN' | 'PROFESSOR' | 'ASSISTANT' | 'SECRETARY' | 'STUDENT';
type StatusFilterOption = 'ALL' | 'ACTIVE' | 'INACTIVE' | 'PENDING';

export default function UserManagement() {
    // State management
    const [users, setUsers] = useState<User[]>([]);
    const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [sortBy, setSortBy] = useState<SortOption>('recent');
    const [roleFilter, setRoleFilter] = useState<FilterOption>('ALL');
    const [statusFilter, setStatusFilter] = useState<StatusFilterOption>('ALL');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [showAddUserModal, setShowAddUserModal] = useState<boolean>(false);
    const [showBulkActions, setShowBulkActions] = useState<boolean>(false);

    const perPage = 10;

    // Sample user data - replace with API call
    useEffect(() => {
        // Mock data - in real app this would be an API call
        const mockUsers: User[] = [
            {
                id: '1',
                name: 'John Smith',
                email: 'john.smith_admin@studentflow.com',
                role: 'ADMIN',
                status: 'ACTIVE',
                lastLogin: '2025-05-29T08:30:00',
                createdAt: '2024-07-15T10:00:00',
                department: 'IT Administration'
            },
            {
                id: '2',
                name: 'Maria Johnson',
                email: 'maria.johnson_student@studentflow.com',
                role: 'STUDENT',
                status: 'ACTIVE',
                lastLogin: '2025-05-28T14:20:00',
                createdAt: '2024-09-01T09:30:00',
                department: 'Computer Science'
            },
            {
                id: '3',
                name: 'Robert Wang',
                email: 'robert.wang_professor@studentflow.com',
                role: 'PROFESSOR',
                status: 'ACTIVE',
                lastLogin: '2025-05-29T11:45:00',
                createdAt: '2023-08-15T08:00:00',
                department: 'Mathematics'
            },
            {
                id: '4',
                name: 'Sarah Lee',
                email: 'sarah.lee_assistant@studentflow.com',
                role: 'ASSISTANT',
                status: 'ACTIVE',
                lastLogin: '2025-05-27T16:10:00',
                createdAt: '2024-02-20T11:15:00',
                department: 'Physics'
            },
            {
                id: '5',
                name: 'Michael Brown',
                email: 'michael.brown_student@studentflow.com',
                role: 'STUDENT',
                status: 'INACTIVE',
                lastLogin: '2025-04-15T09:20:00',
                createdAt: '2024-09-01T10:00:00',
                department: 'Business Administration'
            },
            {
                id: '6',
                name: 'Emily Davis',
                email: 'emily.davis_secretary@studentflow.com',
                role: 'SECRETARY',
                status: 'ACTIVE',
                lastLogin: '2025-05-28T12:30:00',
                createdAt: '2023-11-05T09:45:00',
                department: 'Student Affairs'
            },
            {
                id: '7',
                name: 'David Wilson',
                email: 'david.wilson_professor@studentflow.com',
                role: 'PROFESSOR',
                status: 'ACTIVE',
                lastLogin: '2025-05-29T08:00:00',
                createdAt: '2022-08-01T08:30:00',
                department: 'Computer Science'
            },
            {
                id: '8',
                name: 'Jennifer Garcia',
                email: 'jennifer.garcia_student@studentflow.com',
                role: 'STUDENT',
                status: 'PENDING',
                createdAt: '2025-05-26T14:20:00',
                department: 'Physics'
            },
            {
                id: '9',
                name: 'Daniel Martinez',
                email: 'daniel.martinez_student@studentflow.com',
                role: 'STUDENT',
                status: 'PENDING',
                createdAt: '2025-05-27T10:15:00',
                department: 'Mathematics'
            },
            {
                id: '10',
                name: 'Lisa Anderson',
                email: 'lisa.anderson_professor@studentflow.com',
                role: 'PROFESSOR',
                status: 'INACTIVE',
                lastLogin: '2025-03-20T11:30:00',
                createdAt: '2023-01-15T09:00:00',
                department: 'History'
            },
            {
                id: '11',
                name: 'James Taylor',
                email: 'james.taylor_student@studentflow.com',
                role: 'STUDENT',
                status: 'ACTIVE',
                lastLogin: '2025-05-28T15:45:00',
                createdAt: '2024-09-03T08:30:00',
                department: 'Engineering'
            },
            {
                id: '12',
                name: 'Amanda White',
                email: 'amanda.white_assistant@studentflow.com',
                role: 'ASSISTANT',
                status: 'ACTIVE',
                lastLogin: '2025-05-29T09:10:00',
                createdAt: '2024-01-10T10:20:00',
                department: 'Chemistry'
            }
        ];
        
        setUsers(mockUsers);
        setLoading(false);
    }, []);

    // Filter and sort users
    useEffect(() => {
        let result = [...users];
        
        // Apply search term
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(user => 
                user.name.toLowerCase().includes(term) || 
                user.email.toLowerCase().includes(term) ||
                (user.department && user.department.toLowerCase().includes(term))
            );
        }
        
        // Apply role filter
        if (roleFilter !== 'ALL') {
            result = result.filter(user => user.role === roleFilter);
        }
        
        // Apply status filter
        if (statusFilter !== 'ALL') {
            result = result.filter(user => user.status === statusFilter);
        }
        
        // Apply sorting
        switch (sortBy) {
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'role':
                result.sort((a, b) => a.role.localeCompare(b.role));
                break;
            case 'status':
                result.sort((a, b) => a.status.localeCompare(b.status));
                break;
            case 'recent':
            default:
                // Sort by created date (newest first)
                result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                break;
        }
        
        setFilteredUsers(result);
        setCurrentPage(1); // Reset to first page when filters change
    }, [users, searchTerm, sortBy, roleFilter, statusFilter]);

    // Calculate pagination
    const totalPages = Math.ceil(filteredUsers.length / perPage);
    const startIndex = (currentPage - 1) * perPage;
    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + perPage);

    // Toggle user selection
    const toggleSelectUser = (userId: string) => {
        setSelectedUsers(prev => {
            if (prev.includes(userId)) {
                return prev.filter(id => id !== userId);
            } else {
                return [...prev, userId];
            }
        });
    };

    // Toggle select all users on current page
    const toggleSelectAll = () => {
        if (selectedUsers.length === paginatedUsers.length) {
            // Deselect all if all are selected
            setSelectedUsers([]);
        } else {
            // Select all current page users
            setSelectedUsers(paginatedUsers.map(user => user.id));
        }
    };

    // Handle bulk actions
    const handleBulkAction = (action: 'activate' | 'deactivate' | 'delete') => {
        if (selectedUsers.length === 0) return;
        
        // In a real app, this would make API calls
        switch (action) {
            case 'activate':
                setUsers(prev => prev.map(user => 
                    selectedUsers.includes(user.id) ? {...user, status: 'ACTIVE'} : user
                ));
                break;
            case 'deactivate':
                setUsers(prev => prev.map(user => 
                    selectedUsers.includes(user.id) ? {...user, status: 'INACTIVE'} : user
                ));
                break;
            case 'delete':
                setUsers(prev => prev.filter(user => !selectedUsers.includes(user.id)));
                break;
        }
        
        setSelectedUsers([]);
        setShowBulkActions(false);
    };

    // Get color for role badge
    const getRoleBadgeColor = (role: User['role']) => {
        switch(role) {
            case "ADMIN": return "bg-red-100 text-red-800";
            case "PROFESSOR": return "bg-blue-100 text-blue-800";
            case "ASSISTANT": return "bg-green-100 text-green-800";
            case "SECRETARY": return "bg-purple-100 text-purple-800";
            case "STUDENT": return "bg-gray-100 text-gray-800";
        }
    };

    // Get color for status badge
    const getStatusBadgeColor = (status: User['status']) => {
        switch(status) {
            case "ACTIVE": return "bg-green-100 text-green-800";
            case "INACTIVE": return "bg-gray-100 text-gray-800";
            case "PENDING": return "bg-yellow-100 text-yellow-800";
        }
    };

    // Format date to readable string
    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Never';
        
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Modal for adding new user
    const AddUserModal = () => {
        const [formData, setFormData] = useState({
            name: '',
            email: '',
            role: 'STUDENT' as User['role'],
            department: ''
        });

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setFormData(prev => ({ ...prev, [name]: value }));
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            
            // In a real app, this would be an API call
            const newUser: User = {
                id: (users.length + 1).toString(),
                name: formData.name,
                email: formData.email,
                role: formData.role,
                status: 'ACTIVE',
                createdAt: new Date().toISOString(),
                department: formData.department
            };
            
            setUsers(prev => [...prev, newUser]);
            setShowAddUserModal(false);
        };

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-md">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-white flex items-center">
                            <heroIconsMap.HiUserPlus className="w-5 h-5 mr-2 text-[#9C6FE4]" />
                            Add New User
                        </h2>
                        <button 
                            onClick={() => setShowAddUserModal(false)}
                            className="text-gray-400 hover:text-white"
                        >
                            <heroIconsMap.HiXMark className="w-6 h-6" />
                        </button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded-md bg-[#35323b] text-white border border-[#2d2a33] focus:border-[#9C6FE4] focus:outline-none"
                                placeholder="Enter user's full name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded-md bg-[#35323b] text-white border border-[#2d2a33] focus:border-[#9C6FE4] focus:outline-none"
                                placeholder="example@studentflow.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-1">
                                Role
                            </label>
                            <select
                                id="role"
                                name="role"
                                required
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded-md bg-[#35323b] text-white border border-[#2d2a33] focus:border-[#9C6FE4] focus:outline-none"
                            >
                                <option value="STUDENT">Student</option>
                                <option value="PROFESSOR">Professor</option>
                                <option value="ASSISTANT">Teaching Assistant</option>
                                <option value="SECRETARY">Secretary</option>
                                <option value="ADMIN">Administrator</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="department" className="block text-sm font-medium text-gray-300 mb-1">
                                Department
                            </label>
                            <input
                                type="text"
                                id="department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded-md bg-[#35323b] text-white border border-[#2d2a33] focus:border-[#9C6FE4] focus:outline-none"
                                placeholder="Department or Faculty"
                            />
                        </div>

                        <div className="pt-4 flex justify-end space-x-3">
                            <button
                                type="button"
                                onClick={() => setShowAddUserModal(false)}
                                className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-gray-300 rounded-md transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md transition-all shadow-sm"
                            >
                                Add User
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    return (
        <div className="p-4">
            {/* Header with stats */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold mb-4 text-white flex items-center">
                    <heroIconsMap.HiUserGroup className="w-7 h-7 mr-3 text-[#9C6FE4]" />
                    User Management
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                            <div className="text-white">
                                <div className="text-3xl font-bold">{users.filter(u => u.role === 'STUDENT').length}</div>
                                <div className="text-xs text-gray-300">Students</div>
                            </div>
                            <div className="bg-[#9C6FE4]/20 p-2.5 rounded-full">
                                <heroIconsMap.HiAcademicCap className="w-6 h-6 text-[#9C6FE4]" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                            <div className="text-white">
                                <div className="text-3xl font-bold">{users.filter(u => u.role === 'PROFESSOR').length}</div>
                                <div className="text-xs text-gray-300">Professors</div>
                            </div>
                            <div className="bg-[#63B3ED]/20 p-2.5 rounded-full">
                                <heroIconsMap.HiUser className="w-6 h-6 text-[#63B3ED]" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                            <div className="text-white">
                                <div className="text-3xl font-bold">{users.filter(u => u.status === 'ACTIVE').length}</div>
                                <div className="text-xs text-gray-300">Active Users</div>
                            </div>
                            <div className="bg-[#4FD1C5]/20 p-2.5 rounded-full">
                                <heroIconsMap.HiCheck className="w-6 h-6 text-[#4FD1C5]" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                            <div className="text-white">
                                <div className="text-3xl font-bold">{users.filter(u => u.status === 'PENDING').length}</div>
                                <div className="text-xs text-gray-300">Pending Approval</div>
                            </div>
                            <div className="bg-[#F6AD55]/20 p-2.5 rounded-full">
                                <heroIconsMap.HiClock className="w-6 h-6 text-[#F6AD55]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Search and filters */}
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-5 rounded-lg shadow-md mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    {/* Search bar */}
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search users by name, email, or department..."
                            className="w-full pl-10 pr-4 py-2 bg-[#35323b] text-white rounded-md border border-[#35323b] focus:border-[#9C6FE4] focus:outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <heroIconsMap.HiMagnifyingGlass className="h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                    
                    {/* Action buttons */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowAddUserModal(true)}
                            className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white text-sm rounded-md flex items-center shadow-sm transition-all"
                        >
                            <heroIconsMap.HiUserPlus className="w-4 h-4 mr-2" />
                            Add User
                        </button>
                        
                        <button
                            onClick={() => setShowBulkActions(!showBulkActions)}
                            disabled={selectedUsers.length === 0}
                            className={`px-4 py-2 text-sm rounded-md flex items-center shadow-sm transition-all ${
                                selectedUsers.length > 0
                                    ? 'bg-[#35323b] hover:bg-[#423d4a] text-white'
                                    : 'bg-[#35323b]/50 text-gray-500 cursor-not-allowed'
                            }`}
                        >
                            <heroIconsMap.HiEllipsisVertical className="w-4 h-4 mr-2" />
                            Actions
                            {selectedUsers.length > 0 && (
                                <span className="ml-1.5 px-1.5 py-0.5 bg-[#9C6FE4] text-white rounded-full text-xs">
                                    {selectedUsers.length}
                                </span>
                            )}
                        </button>
                        
                        {/* Bulk actions dropdown */}
                        {showBulkActions && selectedUsers.length > 0 && (
                            <div className="absolute z-10 mt-12 w-48 rounded-md shadow-lg bg-[#26232C] border border-[#35323b]">
                                <div className="py-1">
                                    <button
                                        onClick={() => handleBulkAction('activate')}
                                        className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#35323b] flex items-center"
                                    >
                                        <heroIconsMap.HiCheck className="w-4 h-4 mr-2 text-green-500" />
                                        Activate Users
                                    </button>
                                    <button
                                        onClick={() => handleBulkAction('deactivate')}
                                        className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#35323b] flex items-center"
                                    >
                                        <heroIconsMap.HiNoSymbol className="w-4 h-4 mr-2 text-yellow-500" />
                                        Deactivate Users
                                    </button>
                                    <button
                                        onClick={() => handleBulkAction('delete')}
                                        className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#35323b] flex items-center"
                                    >
                                        <heroIconsMap.HiTrash className="w-4 h-4 mr-2 text-red-500" />
                                        Delete Users
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Role filter */}
                    <div>
                        <label htmlFor="role-filter" className="block text-sm font-medium text-gray-400 mb-1">
                            Filter by Role
                        </label>
                        <select
                            id="role-filter"
                            className="w-full px-3 py-2 bg-[#35323b] text-white rounded-md border border-[#35323b] focus:border-[#9C6FE4] focus:outline-none"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value as FilterOption)}
                        >
                            <option value="ALL">All Roles</option>
                            <option value="STUDENT">Students</option>
                            <option value="PROFESSOR">Professors</option>
                            <option value="ASSISTANT">Teaching Assistants</option>
                            <option value="SECRETARY">Secretaries</option>
                            <option value="ADMIN">Administrators</option>
                        </select>
                    </div>
                    
                    {/* Status filter */}
                    <div>
                        <label htmlFor="status-filter" className="block text-sm font-medium text-gray-400 mb-1">
                            Filter by Status
                        </label>
                        <select
                            id="status-filter"
                            className="w-full px-3 py-2 bg-[#35323b] text-white rounded-md border border-[#35323b] focus:border-[#9C6FE4] focus:outline-none"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as StatusFilterOption)}
                        >
                            <option value="ALL">All Statuses</option>
                            <option value="ACTIVE">Active</option>
                            <option value="INACTIVE">Inactive</option>
                            <option value="PENDING">Pending</option>
                        </select>
                    </div>
                    
                    {/* Sort by */}
                    <div>
                        <label htmlFor="sort-by" className="block text-sm font-medium text-gray-400 mb-1">
                            Sort by
                        </label>
                        <select
                            id="sort-by"
                            className="w-full px-3 py-2 bg-[#35323b] text-white rounded-md border border-[#35323b] focus:border-[#9C6FE4] focus:outline-none"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                        >
                            <option value="recent">Recently Added</option>
                            <option value="name">Name A-Z</option>
                            <option value="role">Role</option>
                            <option value="status">Status</option>
                        </select>
                    </div>
                </div>
            </div>
            
            {/* Users table */}
            <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md overflow-hidden">
                {loading ? (
                    <div className="p-8 flex justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#9C6FE4]"></div>
                    </div>
                ) : filteredUsers.length === 0 ? (
                    <div className="p-8 text-center">
                        <div className="text-gray-400 mb-2">No users found</div>
                        <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-[#35323b]">
                                <tr>
                                    <th scope="col" className="px-4 py-3 text-left">
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 rounded accent-[#9C6FE4] cursor-pointer"
                                                checked={paginatedUsers.length > 0 && selectedUsers.length === paginatedUsers.length}
                                                onChange={toggleSelectAll}
                                            />
                                        </div>
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                        User
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                        Department
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                        Role
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                        Last Login
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#35323b]">
                                {paginatedUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-[#35323b]/40 transition-colors">
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 rounded accent-[#9C6FE4] cursor-pointer"
                                                checked={selectedUsers.includes(user.id)}
                                                onChange={() => toggleSelectUser(user.id)}
                                            />
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#9C6FE4] to-[#7944d9] flex items-center justify-center text-white">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-white">{user.name}</div>
                                                    <div className="text-xs text-gray-400">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <div className="text-sm text-gray-300">{user.department || '-'}</div>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(user.status)}`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-300">
                                            {formatDate(user.lastLogin)}
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end space-x-2">
                                                <button className="p-1 text-gray-400 hover:text-[#9C6FE4] transition-colors">
                                                    <heroIconsMap.HiPencilSquare className="h-5 w-5" />
                                                </button>
                                                <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                                                    <heroIconsMap.HiTrash className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                
                {/* Pagination */}
                {filteredUsers.length > 0 && (
                    <div className="px-4 py-3 flex items-center justify-between border-t border-[#35323b]">
                        <div className="text-sm text-gray-400">
                            Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                            <span className="font-medium">{Math.min(startIndex + perPage, filteredUsers.length)}</span> of{' '}
                            <span className="font-medium">{filteredUsers.length}</span> users
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className={`px-2 py-1 rounded-md ${
                                    currentPage === 1
                                        ? 'bg-[#35323b]/50 text-gray-500 cursor-not-allowed'
                                        : 'bg-[#35323b] text-white hover:bg-[#423d4a]'
                                }`}
                            >
                                <heroIconsMap.HiChevronLeft className="h-5 w-5" />
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .filter(page => 
                                    page === 1 || 
                                    page === totalPages || 
                                    Math.abs(page - currentPage) <= 1
                                )
                                .map((page, index, array) => (
                                    <Fragment key={page}>
                                        {index > 0 && array[index - 1] !== page - 1 && (
                                            <span className="px-2 py-1 text-gray-500">...</span>
                                        )}
                                        <button
                                            onClick={() => setCurrentPage(page)}
                                            className={`px-3 py-1 rounded-md ${
                                                currentPage === page
                                                    ? 'bg-gradient-to-r from-[#9C6FE4] to-[#8959df] text-white'
                                                    : 'bg-[#35323b] text-white hover:bg-[#423d4a]'
                                            }`}
                                        >
                                            {page}
                                        </button>
                                    </Fragment>
                                ))
                            }
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                                className={`px-2 py-1 rounded-md ${
                                    currentPage === totalPages
                                        ? 'bg-[#35323b]/50 text-gray-500 cursor-not-allowed'
                                        : 'bg-[#35323b] text-white hover:bg-[#423d4a]'
                                }`}
                            >
                                <heroIconsMap.HiChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Add User Modal */}
            {showAddUserModal && <AddUserModal />}
        </div>
    );
}