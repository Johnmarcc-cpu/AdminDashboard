// GenerateQRCode.tsx
import React, { useState, useEffect, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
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

import './GenerateQRCode.css';

// Define the shape of a navigation item for better type safety
interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
}

const GenerateQRCode: React.FC = () => {
    const [sessionId, setSessionId] = useState<string>('');
    const [notificationCount, setNotificationCount] = useState<number>(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const qrRef = useRef<HTMLDivElement>(null);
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

    // Get active nav based on current route
    const getActiveNav = () => {
        const currentPath = location.pathname;
        const activeItem = navItems.find(item => item.path === currentPath);
        return activeItem ? activeItem.id : 'dashboard';
    };

    const activeNav = getActiveNav();

    // Function to generate a new session ID
    const generateNewSession = () => {
        const newSession = `session-${Date.now()}`;
        setSessionId(newSession);
    };

    // Generate a session ID when the component first mounts
    useEffect(() => {
        generateNewSession();
    }, []);

    // Function to handle the download
    const handleDownload = () => {
        if (qrRef.current) {
            const canvas = qrRef.current.querySelector<HTMLCanvasElement>('canvas');
            if (canvas) {
                const pngUrl = canvas
                    .toDataURL('image/png')
                    .replace('image/png', 'image/octet-stream');
                const downloadLink = document.createElement('a');
                downloadLink.href = pngUrl;
                downloadLink.download = `${sessionId}.png`;
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
            }
        }
    };

    const today = new Date().toLocaleDateString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric'
    });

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

                {/* QR Code Content */}
                <div className="content-area">
                    <div className="qr-generator-container">
                        <div className="qr-card">
                            <div className="qr-header">
                                <div className="qr-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 4h6v6H4V4zm8 0h6v6h-6V4zM4 14h6v6H4v-6zm8 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v2h-2v-2zm4 4h2v2h-2v-2zm-8-2h2v2h-2v-2zm-4 2h2v2H8v-2zm-2-2H4v-2h2v2z" fill="currentColor"/>
                                    </svg>
                                </div>
                                <div className="qr-header-text">
                                    <h3>Daily Attendance QR Code</h3>
                                    <p>Students scan this QR code to mark their attendance for today</p>
                                </div>
                            </div>

                            <div className="qr-code-container" ref={qrRef}>
                                {sessionId && (
                                    <QRCodeCanvas
                                        value={sessionId}
                                        size={200}
                                        bgColor={"#ffffff"}
                                        fgColor={"#000000"}
                                        level={"L"}
                                        includeMargin={false}
                                    />
                                )}
                            </div>

                            <div className="qr-info">
                                <div className="qr-detail">
                                    <span className="detail-label">Session ID:</span>
                                    <span className="detail-value">{sessionId}</span>
                                </div>
                                <div className="qr-detail">
                                    <span className="detail-label">Valid for:</span>
                                    <span className="detail-value">{today}</span>
                                </div>
                            </div>

                            <div className="qr-actions-container">
                                <button className="btn-generate" onClick={generateNewSession}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="currentColor"/>
                                    </svg>
                                    Generate New QR
                                </button>
                                <button className="btn-download" onClick={handleDownload}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" fill="currentColor"/>
                                    </svg>
                                    Download
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GenerateQRCode;