import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';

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

// Define the shape of a navigation item for better type safety
interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
}

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({
        totalStudents: 1000,
        presentToday: 700,
        absentToday: 50,
        lateToday: 25
    });

    const [notificationCount, setNotificationCount] = useState<number>(0);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    // NAV ITEMS: Walang 'notification' property (tinanggal ang red dots)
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
    const isDashboardRoute = location.pathname === '/dashboard' || location.pathname === '/';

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

    // Existing useEffect for dashboard stats (unchanged)
    useEffect(() => {
        const fetchDashboardData = async (): Promise<void> => {
            try {
                setTimeout(() => {
                    setStats({
                        totalStudents: 1000,
                        presentToday: 700,
                        absentToday: 50,
                        lateToday: 25
                    });
                }, 500);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };

        if (isDashboardRoute) {
            fetchDashboardData();
        }
    }, [isDashboardRoute]);

    // Close dropdown when clicking outside (unchanged)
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

    const handleGenerateQRCode = (): void => {
        navigate('/generate-qr');
    };

    const handleViewRecords = (): void => {
        navigate('/attendance-records');
    };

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
                                {
                                  
                                }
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
                        <h1>{navItems.find(item => item.id === activeNav)?.label || 'Dashboard'}</h1>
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
                            {
                                
                            }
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

                {/* Content Area */}
                <div className="content-area">
                    {/* Show dashboard content only on dashboard route */}
                    {isDashboardRoute ? (
                        <div className="page-container">
                            {/* Stats Grid */}
                            <div className="stats-section">
                                <h2 className="section-title">Overview</h2>
                                <div className="stats-grid">
                                    <div className="stat-card">
                                        <div className="stat-header">
                                            <h3>TOTAL STUDENTS</h3>
                                            <span className="stat-percentage">100%</span>
                                        </div>
                                        <div className="stat-value">{stats.totalStudents.toLocaleString()}</div>
                                        <div className="stat-trend">All registered students</div>
                                    </div>

                                    <div className="stat-card">
                                        <div className="stat-header">
                                            <h3>PRESENT TODAY</h3>
                                            <span className="stat-percentage">70%</span>
                                        </div>
                                        <div className="stat-value">{stats.presentToday.toLocaleString()}</div>
                                        <div className="stat-trend">Marked as present</div>
                                    </div>

                                    <div className="stat-card">
                                        <div className="stat-header">
                                            <h3>ABSENT TODAY</h3>
                                            <span className="stat-percentage">5%</span>
                                        </div>
                                        <div className="stat-value">{stats.absentToday.toLocaleString()}</div>
                                        <div className="stat-trend">No attendance recorded</div>
                                    </div>

                                    <div className="stat-card">
                                        <div className="stat-header">
                                            <h3>LATE TODAY</h3>
                                            <span className="stat-percentage">2.5%</span>
                                        </div>
                                        <div className="stat-value">{stats.lateToday.toLocaleString()}</div>
                                        <div className="stat-trend">Arrived after schedule</div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="quick-actions-section">
                                <h2 className="section-title">Quick Actions</h2>
                                <div className="action-buttons">
                                    <button 
                                        className="action-btn primary"
                                        onClick={handleGenerateQRCode}
                                    >
                                        <img src={qrIcon} alt="QR Code" className="action-btn-icon" />
                                        Generate Today's QR Code
                                    </button>
                                    <button 
                                        className="action-btn secondary"
                                        onClick={handleViewRecords}
                                    >
                                        <img src={recordsIcon} alt="Records" className="action-btn-icon" />
                                        View Attendance Records
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* For other pages, the content will be rendered by React Router */
                        <div className="page-container">
                            {/* This area will be filled by the routed components */}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;