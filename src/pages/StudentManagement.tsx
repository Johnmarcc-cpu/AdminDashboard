// StudentManagement.tsx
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

import './StudentManagement.css';

interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
}

interface Student {
    studentId: string;
    name: string;
    email: string;
    course: string;
    section: string;
}

const StudentManagement: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [notificationCount, setNotificationCount] = useState<number>(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newStudent, setNewStudent] = useState({
        studentId: '',
        name: '',
        email: '',
        course: '',
        section: ''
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

    // Sample student data
    const studentsData: Student[] = [
        { studentId: 'STU001', name: 'John Smith', email: 'john.smith@university.edu', course: 'Computer Science', section: 'A' },
        { studentId: 'STU002', name: 'Sarah Johnson', email: 'sarah.j@university.edu', course: 'Computer Science', section: 'A' },
        { studentId: 'STU003', name: 'Michael Brown', email: 'm.brown@university.edu', course: 'Mathematics', section: 'B' },
        { studentId: 'STU004', name: 'Emily Davis', email: 'emily.d@university.edu', course: 'Computer Science', section: 'B' },
        { studentId: 'STU005', name: 'David Wilson', email: 'd.wilson@university.edu', course: 'Computer Science', section: 'A' },
        { studentId: 'STU006', name: 'Lisa Martinez', email: 'lisa.m@university.edu', course: 'Mathematics', section: 'C' }
    ];

    // Get active nav based on current route
    const getActiveNav = () => {
        const currentPath = location.pathname;
        const activeItem = navItems.find(item => item.path === currentPath);
        return activeItem ? activeItem.id : 'dashboard';
    };

    const activeNav = getActiveNav();

    // Filter students based on search term
    const filteredStudents = studentsData.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.course.toLowerCase().includes(searchTerm.toLowerCase())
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

    const handleEditStudent = (studentId: string) => {
        console.log('Editing student:', studentId);
        alert(`Editing student ${studentId}`);
    };

    const handleDeleteStudent = (studentId: string) => {
        console.log('Deleting student:', studentId);
        if (window.confirm(`Are you sure you want to delete student ${studentId}?`)) {
            alert(`Student ${studentId} deleted successfully`);
        }
    };

    const handleAddStudent = () => {
        setShowAddForm(true);
        // Generate a new student ID
        const nextId = `STU${(studentsData.length + 1).toString().padStart(3, '0')}`;
        setNewStudent({
            studentId: nextId,
            name: '',
            email: '',
            course: '',
            section: ''
        });
    };

    const handleCancelAdd = () => {
        setShowAddForm(false);
        setNewStudent({
            studentId: '',
            name: '',
            email: '',
            course: '',
            section: ''
        });
    };

    const handleSubmitStudent = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Adding new student:', newStudent);
        alert(`Student ${newStudent.name} added successfully!`);
        setShowAddForm(false);
        setNewStudent({
            studentId: '',
            name: '',
            email: '',
            course: '',
            section: ''
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewStudent(prev => ({
            ...prev,
            [name]: value
        }));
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

                {/* Student Management Content */}
                <div className="content-area">
                    <div className="student-management-container">
                        <div className="component-header">
                            <h2>Student Management</h2>
                            <p>Add, edit, or remove student records</p>
                        </div>
                        
                        {/* Add Student Form */}
                        {showAddForm && (
                            <div className="add-student-form">
                                <div className="form-header">
                                    <h3>Add New Student</h3>
                                    <p>Enter the student details below</p>
                                </div>
                                
                                <form onSubmit={handleSubmitStudent}>
                                    <div className="form-group">
                                        <label htmlFor="studentId">Student ID</label>
                                        <input
                                            type="text"
                                            id="studentId"
                                            name="studentId"
                                            value={newStudent.studentId}
                                            readOnly
                                            className="readonly-input"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="name">Full Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={newStudent.name}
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
                                            value={newStudent.email}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="Enter email address"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="course">Course</label>
                                        <select
                                            id="course"
                                            name="course"
                                            value={newStudent.course}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">Select Course</option>
                                            <option value="Computer Science">Computer Science</option>
                                            <option value="Mathematics">Mathematics</option>
                                            <option value="Physics">Physics</option>
                                            <option value="Engineering">Engineering</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="section">Section</label>
                                        <select
                                            id="section"
                                            name="section"
                                            value={newStudent.section}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">Select Section</option>
                                            <option value="A">A</option>
                                            <option value="B">B</option>
                                            <option value="C">C</option>
                                            <option value="D">D</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-actions">
                                        <button type="button" className="btn-secondary" onClick={handleCancelAdd}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn-primary">
                                            Add Student
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                        
                        {/* Management Actions */}
                        <div className="management-actions">
                            <div className="search-container">
                                <img src={searchIcon} alt="Search" className="search-icon" />
                                <input 
                                    type="text" 
                                    placeholder="Search students..." 
                                    className="search-input"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button 
                                className="btn-primary"
                                onClick={handleAddStudent}
                                disabled={showAddForm}
                            >
                                + Add Student
                            </button>
                        </div>

                        {/* Student List */}
                        <div className="records-section">
                            <h3>Student List</h3>
                            <div className="students-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Student ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Course</th>
                                            <th>Section</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStudents.map((student, index) => (
                                            <tr key={index}>
                                                <td className="student-id">{student.studentId}</td>
                                                <td className="student-name">{student.name}</td>
                                                <td className="student-email">{student.email}</td>
                                                <td className="student-course">{student.course}</td>
                                                <td className="student-section">{student.section}</td>
                                                <td className="actions-cell">
                                                    <button 
                                                        className="btn-edit"
                                                        onClick={() => handleEditStudent(student.studentId)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className="btn-delete"
                                                        onClick={() => handleDeleteStudent(student.studentId)}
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

                        {/* Summary Section */}
                        <div className="management-summary">
                            <div className="summary-item">
                                <span className="summary-value">{studentsData.length}</span>
                                <span className="summary-label">Total Students</span>
                            </div>
                            <div className="summary-item">
                                <span className="summary-value">
                                    {studentsData.filter(s => s.course === 'Computer Science').length}
                                </span>
                                <span className="summary-label">Computer Science</span>
                            </div>
                            <div className="summary-item">
                                <span className="summary-value">
                                    {studentsData.filter(s => s.course === 'Mathematics').length}
                                </span>
                                <span className="summary-label">Mathematics</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentManagement;