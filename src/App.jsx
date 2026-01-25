import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import { useThemeStore } from './store/themeStore';
import { Toast } from './components/common/Toast';
import { ThemeToggle } from './components/common/ThemeToggle';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ChatPage } from './pages/ChatPage';
import { SettingsPage } from './pages/SettingsPage';
import { GoogleCallbackPage } from './pages/GoogleCallbackPage';
import './styles/globals.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/" replace />;
};

// Public Route Component (redirect to chat if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? children : <Navigate to="/chat" replace />;
};

function App() {
  const { theme, initializeTheme, userBubbleColor } = useThemeStore();

  useEffect(() => {
    initializeTheme();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Apply custom user bubble color
  useEffect(() => {
    if (userBubbleColor) {
      document.documentElement.style.setProperty('--user-bubble', userBubbleColor);
      // We also update the light/dark specific ones to override them if needed, 
      // or we can rely on specific selectors. 
      // The simplest way to override the theme defaults is setting the variable on the element directly 
      // because inline styles have high specificity, effectively overriding the class/attribute based css variables 
      // if they are defined on :root or [data-theme].
      // However, to be safe, we update the specific variable used in CSS.
      // In globals.css: --user-bubble: var(--user-bubble-light/dark);
      // So we need to override --user-bubble directly.
    }
  }, [userBubbleColor]);

  return (
    <Router>
      <Toast />
      <ThemeToggle />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
        <Route path="/auth/google/callback" element={<GoogleCallbackPage />} />

        {/* Protected Routes */}
        <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
