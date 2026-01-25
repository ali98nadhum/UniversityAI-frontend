import { useLocation } from 'react-router-dom';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useThemeStore } from '../../store/themeStore';
import { THEME_MODES } from '../../utils/constants';
import './ThemeToggle.css';

export const ThemeToggle = () => {
    const { theme, toggleTheme } = useThemeStore();
    const location = useLocation();

    // Don't show floating toggle on chat page (it has one in navbar)
    if (location.pathname === '/chat') {
        return null;
    }

    return (
        <button
            className="theme-toggle-floating"
            onClick={toggleTheme}
            title={theme === THEME_MODES.DARK ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}
        >
            {theme === THEME_MODES.DARK ? <FaSun className="toggle-icon" /> : <FaMoon className="toggle-icon" />}
        </button>
    );
};
