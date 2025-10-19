import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Import images with correct paths
import logo from '../assets/attendscan-high-resolution-logo-grayscale-transparent.png';
import userAvatar from '../assets/User.png';
import searchIcon from '../assets/SearchIcon.png';
import bellIcon from '../assets/NotifIcon.png';
import dashboardIcon from '../assets/Dashboard.png';
import qrIcon from '../assets/qrCode.png';
import recordsIcon from '../assets/Record.png';
import studentsIcon from '../assets/Students.png';
import instructorsIcon from '../assets/Instructor.png';
import settingsIcon from '../assets/Settings.png';
import profileIcon from '../assets/User.png';
import logoutIcon from '../assets/Logout.png';

import './InstructorManagement.css';

interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
}

interface Instructor {
    instructorId: string;
    name: string;
    email: string;
    department: string;
    courses: number;
    status: 'Active' | 'Inactive';
    joinDate: string;
}

const InstructorManagement: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [notificationCount, setNotificationCount] = useState<number>(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newInstructor, setNewInstructor] = useState({
        name: '',
        email: '',
        department: '',
        status: 'Active' as 'Active' | 'Inactive'
    });
    const profileRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    // NAV ITEMS
    const navItems: NavItem[] = [
        { id: 'dashboard', label: 'Dashboard', icon: dashboardIcon, path: '/dashboard' },
        { id: 'qr', label: 'Generate QR Code', icon: qrIcon, path: '/generate-qr' },
        { id: 'records', label: 'Attendance Records', icon: recordsIcon, path: '/attendance-records' },
        { id: 'students', label: 'Student Management', icon: studentsIcon, path: '/student-management' },
        { id: 'instructors', label: 'Instructor Management', icon: instructorsIcon, path: '/instructor-management' },
        { id: 'settings', label: 'Settings', icon: settingsIcon, path: '/settings' }
    ];

    const profileOptions = [
        { id: 'profile', label: 'My Profile', icon: profileIcon },
        { id: 'logout', label: 'Logout', icon: logoutIcon }
    ];

    // Sample instructor data
    const instructorsData: Instructor[] = [
        { instructorId: 'INS001', name: 'Dr. Maria Santos', email: 'maria.santos@school.edu', department: 'Computer Science', courses: 3, status: 'Active', joinDate: '1/15/2022' },
        { instructorId: 'INS002', name: 'Prof. John Smith', email: 'john.smith@school.edu', department: 'Mathematics', courses: 2, status: 'Active', joinDate: '8/20/2021' },
        { instructorId: 'INS003', name: 'Dr. Ana Rodriguez', email: 'ana.rodriguez@school.edu', department: 'Physics', courses: 1, status: 'Inactive', joinDate: '2/10/2023' },
        { instructorId: 'INS004', name: 'Prof. Michael Brown', email: 'michael.brown@school.edu', department: 'Chemistry', courses: 4, status: 'Active', joinDate: '9/5/2020' }
    ];

    // Get active nav based on current route
    const getActiveNav = () => {
        const currentPath = location.pathname;
        const activeItem = navItems.find(item => item.path === currentPath);
        return activeItem ? activeItem.id : 'dashboard';
    };

    const activeNav = getActiveNav();

    // Filter instructors based on search term
    const filteredInstructors = instructorsData.filter(instructor =>
        instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        instructor.instructorId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        instructor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        instructor.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                setTimeout(() => {
                    setNotificationCount(3); 
                }, 1000);
            } catch (error) {
                console.error('Error fetching notifications:', error);
            }
        };

        fetchNotifications();
    }, []); 

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setProfileDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleNotificationClick = (): void => {
        console.log('Opening notifications...');
        alert(`You have ${notificationCount} new notification(s)`);
        setNotificationCount(0); 
    };

    const handleNavClick = (path: string, _itemId: string): void => {
        navigate(path);
    };

    const handleProfileClick = (): void => {
        setProfileDropdownOpen(!profileDropdownOpen);
    };

    const handleProfileOptionClick = (optionId: string): void => {
        setProfileDropdownOpen(false);
        
        if (optionId === 'profile') {
            console.log('Opening profile...');
            alert('Opening Profile Settings');
        } else if (optionId === 'logout') {
            console.log('Logging out...');
            alert('Logging out...');
            // Add your logout logic here
        }
    };

    const handleEditInstructor = (instructorId: string) => {
        console.log('Editing instructor:', instructorId);
        alert(`Editing instructor ${instructorId}`);
    };

    const handleDeleteInstructor = (instructorId: string) => {
        console.log('Deleting instructor:', instructorId);
        if (window.confirm(`Are you sure you want to delete instructor ${instructorId}?`)) {
            alert(`Instructor ${instructorId} deleted successfully`);
        }
    };

    const handleAddInstructor = () => {
        setShowAddForm(true);
        setNewInstructor({
            name: '',
            email: '',
            department: '',
            status: 'Active'
        });
    };

    const handleCancelAdd = () => {
        setShowAddForm(false);
        setNewInstructor({
            name: '',
            email: '',
            department: '',
            status: 'Active'
        });
    };

    const handleSubmitInstructor = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Adding new instructor:', newInstructor);
        alert(`Instructor ${newInstructor.name} added successfully!`);
        setShowAddForm(false);
        setNewInstructor({
            name: '',
            email: '',
            department: '',
            status: 'Active'
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewInstructor(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Calculate summary statistics
    const totalInstructors = instructorsData.length;
    const activeInstructors = instructorsData.filter(inst => inst.status === 'Active').length;
    const departments = [...new Set(instructorsData.map(inst => inst.department))].length;
    const totalCourses = instructorsData.reduce((sum, inst) => sum + inst.courses, 0);

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <img src={logo} alt="AttendScan" className="sidebar-logo" />
                </div>
                <nav className="sidebar-nav">
                    <ul>
                        {navItems.map((item) => (
                            <li 
                                key={item.id}
                                className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                                onClick={() => handleNavClick(item.path, item.id)}
                            >
                                <img src={item.icon} alt={item.label} className="nav-icon" />
                                <span className="nav-label">{item.label}</span>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <header className="main-header">
                    <div className="header-left">
                        <button 
                            className="menu-toggle"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            aria-label="Toggle sidebar"
                        >
                            ☰
                        </button>
                        <h1>Dashboard</h1>
                    </div>
                    
                    <div className="header-right">
                        <div className="search-container">
                            <img src={searchIcon} alt="Search" className="search-icon" />
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="search-input"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        
                        <button 
                            className="notification-btn"
                            onClick={handleNotificationClick}
                        >
                            <img src={bellIcon} alt="Notifications" className="bell-icon" />
                            {notificationCount > 0 && (
                                <span className="notification-badge">{notificationCount}</span>
                            )}
                        </button>
                        
                        <div 
                            className="user-profile"
                            onClick={handleProfileClick}
                            ref={profileRef}
                        >
                            <img src={userAvatar} alt="Admin" className="user-avatar" />
                            <span className="user-name">Admin</span>
                            <span className={`dropdown-arrow ${profileDropdownOpen ? 'open' : ''}`}>
                                ▼
                            </span>
                            
                            {/* Profile Dropdown */}
                            {profileDropdownOpen && (
                                <div className="profile-dropdown">
                                    {profileOptions.map((option) => (
                                        <div 
                                            key={option.id}
                                            className="dropdown-item"
                                            onClick={() => handleProfileOptionClick(option.id)}
                                        >
                                            <img src={option.icon} alt={option.label} className="dropdown-icon" />
                                            <span className="dropdown-label">{option.label}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Instructor Management Content */}
                <div className="content-area">
                    <div className="instructor-management-container">
                        <div className="component-header">
                            <h2>Instructor Management</h2>
                            <p>Manage instructor accounts and their access to the system</p>
                        </div>
                        
                        {/* Summary Section */}
                        <div className="management-summary">
                            <div className="summary-item">
                                <span className="summary-value">{totalInstructors}</span>
                                <span className="summary-label">Total Instructors</span>
                            </div>
                            <div className="summary-item">
                                <span className="summary-value">{activeInstructors}</span>
                                <span className="summary-label">Active Instructors</span>
                            </div>
                            <div className="summary-item">
                                <span className="summary-value">{departments}</span>
                                <span className="summary-label">Departments</span>
                            </div>
                            <div className="summary-item">
                                <span className="summary-value">{totalCourses}</span>
                                <span className="summary-label">Total Courses</span>
                            </div>
                        </div>

                        {/* Management Actions */}
                        <div className="management-actions">
                            <div className="search-container">
                                <img src={searchIcon} alt="Search" className="search-icon" />
                                <input 
                                    type="text" 
                                    placeholder="Search instructors..." 
                                    className="search-input"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button 
                                className="btn-primary"
                                onClick={handleAddInstructor}
                                disabled={showAddForm}
                            >
                                +  Add Instructor
                            </button>
                        </div>

                        {/* Add Instructor Form */}
                        {showAddForm && (
                            <div className="add-instructor-form">
                                <div className="form-header">
                                    <h3>Add New Instructor</h3>
                                    <p>Enter the instructor details below</p>
                                </div>
                                
                                <form onSubmit={handleSubmitInstructor}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="name">Full Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={newInstructor.name}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="Enter full name"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="email">Email</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={newInstructor.email}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="Enter email address"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="department">Department</label>
                                            <select
                                                id="department"
                                                name="department"
                                                value={newInstructor.department}
                                                onChange={handleInputChange}
                                                required
                                            >
                                                <option value="">Select Department</option>
                                                <option value="Computer Science">Computer Science</option>
                                                <option value="Mathematics">Mathematics</option>
                                                <option value="Physics">Physics</option>
                                                <option value="Chemistry">Chemistry</option>
                                                <option value="Engineering">Engineering</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="status">Status</label>
                                            <select
                                                id="status"
                                                name="status"
                                                value={newInstructor.status}
                                                onChange={handleInputChange}
                                                required
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        </div>
                                    </div>
                                    
                                    <div className="form-actions">
                                        <button type="button" className="btn-secondary" onClick={handleCancelAdd}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn-primary">
                                            Add Instructor
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Instructors Table */}
                        <div className="records-section">
                            <h3>All Instructors</h3>
                            <div className="instructors-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Instructor ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Department</th>
                                            <th>Courses</th>
                                            <th>Status</th>
                                            <th>Join Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredInstructors.map((instructor, index) => (
                                            <tr key={index}>
                                                <td className="instructor-id">{instructor.instructorId}</td>
                                                <td className="instructor-name">{instructor.name}</td>
                                                <td className="instructor-email">{instructor.email}</td>
                                                <td className="instructor-department">{instructor.department}</td>
                                                <td className="instructor-courses">{instructor.courses}</td>
                                                <td className="instructor-status">
                                                    <span className={`status-badge ${instructor.status.toLowerCase()}`}>
                                                        {instructor.status}
                                                    </span>
                                                </td>
                                                <td className="instructor-join-date">{instructor.joinDate}</td>
                                                <td className="actions-cell">
                                                    <button 
                                                        className="btn-edit"
                                                        onClick={() => handleEditInstructor(instructor.instructorId)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className="btn-delete"
                                                        onClick={() => handleDeleteInstructor(instructor.instructorId)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorManagement;