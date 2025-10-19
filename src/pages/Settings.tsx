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

import './Settings.css';

interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
}

const Settings: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'general' | 'attendance' | 'account'>('general');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [notificationCount, setNotificationCount] = useState<number>(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Settings state
    const [settings, setSettings] = useState({
        systemName: 'AttendScan',
        universityName: 'University Name',
        systemVersion: 'v1.0.0',
        lateThreshold: 15,
        autoGenerateQR: true,
        emailNotifications: true,
        adminName: 'Admin',
        adminEmail: 'admin@university.edu',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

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

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    const handleSaveSettings = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Saving settings:', settings);
        alert('Settings saved successfully!');
    };

    const handleResetSettings = () => {
        if (window.confirm('Are you sure you want to reset all settings to default?')) {
            setSettings({
                systemName: 'AttendScan',
                universityName: 'University Name',
                systemVersion: 'v1.0.0',
                lateThreshold: 15,
                autoGenerateQR: true,
                emailNotifications: true,
                adminName: 'Admin',
                adminEmail: 'admin@university.edu',
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            });
            alert('Settings reset to default!');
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

                {/* Settings Content */}
                <div className="content-area">
                    <div className="page-component">
                        <div className="component-header">
                            <h2>Settings</h2>
                            <p>Manage system settings and preferences</p>
                        </div>
                        
                        <div className="page-content-wrapper">
                            <div className="settings-content">
                                <div className="settings-tabs">
                                    <button
                                        className={`tab-button ${activeTab === 'general' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('general')}
                                    >
                                        General
                                    </button>
                                    <button
                                        className={`tab-button ${activeTab === 'attendance' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('attendance')}
                                    >
                                        Attendance
                                    </button>
                                    <button
                                        className={`tab-button ${activeTab === 'account' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('account')}
                                    >
                                        Admin Account
                                    </button>
                                </div>

                                <form onSubmit={handleSaveSettings}>
                                    <div className="settings-panel">
                                        {activeTab === 'general' && (
                                            <div className="settings-section">
                                                <h3>System Information</h3>
                                                <p className="setting-description">Basic information about the AttendScan system</p>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="systemName">System Name</label>
                                                    <input
                                                        type="text"
                                                        id="systemName"
                                                        name="systemName"
                                                        value={settings.systemName}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter system name"
                                                    />
                                                </div>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="universityName">University Name</label>
                                                    <input
                                                        type="text"
                                                        id="universityName"
                                                        name="universityName"
                                                        value={settings.universityName}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter university name"
                                                    />
                                                </div>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="systemVersion">System Version</label>
                                                    <input
                                                        type="text"
                                                        id="systemVersion"
                                                        name="systemVersion"
                                                        value={settings.systemVersion}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter system version"
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'attendance' && (
                                            <div className="settings-section">
                                                <h3>Attendance Settings</h3>
                                                <p className="setting-description">Configure attendance tracking rules</p>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="lateThreshold">Late Threshold (minutes)</label>
                                                    <input
                                                        type="number"
                                                        id="lateThreshold"
                                                        name="lateThreshold"
                                                        value={settings.lateThreshold}
                                                        onChange={handleInputChange}
                                                        min="1"
                                                        max="60"
                                                    />
                                                    <p className="setting-description">
                                                        Students arriving after this time will be marked as late
                                                    </p>
                                                </div>
                                                
                                                <div className="setting-item">
                                                    <label className="setting-label">
                                                        <input 
                                                            type="checkbox" 
                                                            name="autoGenerateQR"
                                                            checked={settings.autoGenerateQR}
                                                            onChange={handleInputChange}
                                                        />
                                                        <span className="setting-text">Auto-generate Daily QR Code</span>
                                                    </label>
                                                    <p className="setting-description">
                                                        Automatically generate QR code at system start time
                                                    </p>
                                                </div>
                                                
                                                <div className="setting-item">
                                                    <label className="setting-label">
                                                        <input 
                                                            type="checkbox" 
                                                            name="emailNotifications"
                                                            checked={settings.emailNotifications}
                                                            onChange={handleInputChange}
                                                        />
                                                        <span className="setting-text">Email Notifications</span>
                                                    </label>
                                                    <p className="setting-description">
                                                        Send email notifications for absent students
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'account' && (
                                            <div className="settings-section">
                                                <h3>Admin Account</h3>
                                                <p className="setting-description">Manage your admin account settings</p>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="adminName">Admin Name</label>
                                                    <input
                                                        type="text"
                                                        id="adminName"
                                                        name="adminName"
                                                        value={settings.adminName}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter admin name"
                                                    />
                                                </div>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="adminEmail">Email</label>
                                                    <input
                                                        type="email"
                                                        id="adminEmail"
                                                        name="adminEmail"
                                                        value={settings.adminEmail}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter admin email"
                                                    />
                                                </div>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="currentPassword">Current Password</label>
                                                    <input
                                                        type="password"
                                                        id="currentPassword"
                                                        name="currentPassword"
                                                        value={settings.currentPassword}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter current password"
                                                    />
                                                </div>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="newPassword">New Password</label>
                                                    <input
                                                        type="password"
                                                        id="newPassword"
                                                        name="newPassword"
                                                        value={settings.newPassword}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter new password"
                                                    />
                                                </div>
                                                
                                                <div className="form-group">
                                                    <label htmlFor="confirmPassword">Confirm New Password</label>
                                                    <input
                                                        type="password"
                                                        id="confirmPassword"
                                                        name="confirmPassword"
                                                        value={settings.confirmPassword}
                                                        onChange={handleInputChange}
                                                        placeholder="Confirm new password"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="settings-actions">
                                        <button type="submit" className="btn-primary">Save Settings</button>
                                        <button type="button" className="btn-secondary" onClick={handleResetSettings}>
                                            Reset to Default
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;