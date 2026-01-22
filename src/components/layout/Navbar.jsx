import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMoon, FaSun, FaCog, FaSignOutAlt, FaBars } from 'react-icons/fa';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { THEME_MODES } from '../../utils/constants';
import './Navbar.css';

export const Navbar = ({ onToggleSidebar }) => {
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();
    const { theme, toggleTheme } = useThemeStore();
    const [showMenu, setShowMenu] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <button className="sidebar-toggle" onClick={onToggleSidebar}>
                    <FaBars />
                </button>
                <div className="navbar-logo">
                    <img src="/logo.svg" alt="Logo" className="navbar-logo-img" />
                    <span className="navbar-title">مساعد الجامعة</span>
                </div>
            </div>

            <div className="navbar-right">
                <button className="navbar-icon-btn" onClick={toggleTheme} title="تبديل الوضع">
                    {theme === THEME_MODES.DARK ? <FaSun /> : <FaMoon />}
                </button>

                <div className="navbar-user" onClick={() => setShowMenu(!showMenu)}>
                    <div className="navbar-avatar">
                        {user?.avatar ? (
                            <img src={user.avatar} alt={user.name} />
                        ) : (
                            <span>{user?.name?.charAt(0) || 'U'}</span>
                        )}
                    </div>
                    <span className="navbar-username">{user?.name || 'مستخدم'}</span>

                    {showMenu && (
                        <div className="navbar-dropdown">
                            <button onClick={() => { navigate('/settings'); setShowMenu(false); }}>
                                <FaCog /> الإعدادات
                            </button>
                            <button onClick={handleLogout}>
                                <FaSignOutAlt /> تسجيل الخروج
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};
