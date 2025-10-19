// AttendanceRecords.tsx
import React, { useState } from 'react';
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

import './AttendanceRecords.css';

interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
}

interface AttendanceRecord {
    studentId: string;
    name: string;
    date: string;
    time: string;
    status: 'Present' | 'Late' | 'Absent';
}

const AttendanceRecords: React.FC = () => {
    const [dateFrom, setDateFrom] = useState<string>('01/10/2025');
    const [dateTo, setDateTo] = useState<string>('01/10/2025');
    const [course, setCourse] = useState<string>('All Courses');
    const [section, setSection] = useState<string>('All Sections');
    const [notificationCount, setNotificationCount] = useState<number>(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const profileRef = React.useRef<HTMLDivElement>(null);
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

    // Sample attendance data
    const attendanceData: AttendanceRecord[] = [
        { studentId: 'STU001', name: 'John Smith', date: '2025-10-01', time: '08:15 AM', status: 'Present' },
        { studentId: 'STU002', name: 'Sarah Johnson', date: '2025-10-01', time: '08:45 AM', status: 'Late' },
        { studentId: 'STU003', name: 'Michael Brown', date: '2025-10-01', time: '08:10 AM', status: 'Present' },
        { studentId: 'STU004', name: 'Emily Davis', date: '2025-10-01', time: '-', status: 'Absent' },
        { studentId: 'STU005', name: 'David Wilson', date: '2025-10-01', time: '08:05 AM', status: 'Present' },
        { studentId: 'STU006', name: 'Lisa Martinez', date: '2025-10-01', time: '08:50 AM', status: 'Late' },
        { studentId: 'STU007', name: 'James Anderson', date: '2025-10-01', time: '08:20 AM', status: 'Present' }
    ];

    // Get active nav based on current route
    const getActiveNav = () => {
        const currentPath = location.pathname;
        const activeItem = navItems.find(item => item.path === currentPath);
        return activeItem ? activeItem.id : 'dashboard';
    };

    const activeNav = getActiveNav();

    React.useEffect(() => {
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
    React.useEffect(() => {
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

    const handleApplyFilters = () => {
        console.log('Applying filters:', { dateFrom, dateTo, course, section });
        alert('Filters applied successfully!');
    };

    const handleResetFilters = () => {
        setDateFrom('01/10/2025');
        setDateTo('01/10/2025');
        setCourse('All Courses');
        setSection('All Sections');
    };

    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case 'Present': return 'status-badge present';
            case 'Late': return 'status-badge late';
            case 'Absent': return 'status-badge absent';
            default: return 'status-badge';
        }
    };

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

                {/* Attendance Records Content */}
                <div className="content-area">
                    <div className="attendance-container">
                        <div className="component-header">
                            <h2>Attendance Records</h2>
                            <p>View and filter student attendance records</p>
                        </div>
                        
                        {/* Filter Options */}
                        <div className="filters-section">
                            <h3>Filter Options</h3>
                            <div className="filters-grid">
                                <div className="filter-group">
                                    <label>Date From</label>
                                    <input
                                        type="text"
                                        value={dateFrom}
                                        onChange={(e) => setDateFrom(e.target.value)}
                                        className="filter-input"
                                    />
                                </div>
                                <div className="filter-group">
                                    <label>Date To</label>
                                    <input
                                        type="text"
                                        value={dateTo}
                                        onChange={(e) => setDateTo(e.target.value)}
                                        className="filter-input"
                                    />
                                </div>
                                <div className="filter-group">
                                    <label>Course</label>
                                    <select
                                        value={course}
                                        onChange={(e) => setCourse(e.target.value)}
                                        className="filter-select"
                                    >
                                        <option>All Courses</option>
                                        <option>Mathematics 101</option>
                                        <option>Physics 201</option>
                                        <option>Computer Science 301</option>
                                    </select>
                                </div>
                                <div className="filter-group">
                                    <label>Section</label>
                                    <select
                                        value={section}
                                        onChange={(e) => setSection(e.target.value)}
                                        className="filter-select"
                                    >
                                        <option>All Sections</option>
                                        <option>Section A</option>
                                        <option>Section B</option>
                                        <option>Section C</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="filter-actions">
                                <button className="btn-primary" onClick={handleApplyFilters}>
                                    Apply Filters
                                </button>
                                <button className="btn-secondary" onClick={handleResetFilters}>
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* Attendance Records Table */}
                        <div className="records-section">
                            <h3>Attendance Records</h3>
                            <div className="records-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Student ID</th>
                                            <th>Name</th>
                                            <th>Date</th>
                                            <th>Time</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {attendanceData.map((record, index) => (
                                            <tr key={index}>
                                                <td className="student-id">{record.studentId}</td>
                                                <td className="student-name">{record.name}</td>
                                                <td className="attendance-date">{record.date}</td>
                                                <td className="attendance-time">{record.time}</td>
                                                <td>
                                                    <span className={getStatusBadgeClass(record.status)}>
                                                        {record.status}
                                                    </span>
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

export default AttendanceRecords;