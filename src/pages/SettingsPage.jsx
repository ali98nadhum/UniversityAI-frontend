import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMoon, FaSun, FaUser, FaTrash, FaArrowLeft, FaUpload } from 'react-icons/fa';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { profileAPI } from '../api/profile';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { showToast } from '../components/common/Toast';

import { THEME_MODES, USER_ROLES } from '../utils/constants';
import './SettingsPage.css';

export const SettingsPage = () => {
    const navigate = useNavigate();
    const { user, updateUser, logout } = useAuthStore();
    const { theme, toggleTheme } = useThemeStore();
    const [isLoading, setIsLoading] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);

    const [formData, setFormData] = useState({
        name: user?.name || '',
        department: user?.department || '',
        stage: user?.stage || '',
        email: user?.email || '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUploadAvatar = async () => {
        if (!avatarFile) return;

        setIsLoading(true);
        try {
            const data = await profileAPI.uploadAvatar(avatarFile);
            updateUser(data.user);
            showToast('تم تحديث الصورة الشخصية بنجاح', 'success');
            setAvatarFile(null);
            setAvatarPreview(null);
        } catch (error) {
            showToast(error.response?.data?.error || 'فشل تحديث الصورة', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();

        if (user?.role !== USER_ROLES.STUDENT) {
            showToast('فقط الطلاب يمكنهم تحديث معلوماتهم', 'warning');
            return;
        }

        setIsLoading(true);
        try {
            const data = await profileAPI.updateProfile(formData);
            // Exclude avatar from the update to prevent overwriting it with null/invalid data from backend
            // since this endpoint is for text updates only.
            const { avatar, ...userWithoutAvatar } = data.user;
            updateUser(userWithoutAvatar);

            showToast('تم تحديث البيانات بنجاح', 'success');
        } catch (error) {
            showToast(error.response?.data?.error || 'فشل تحديث البيانات', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteAccount = async () => {
        setIsLoading(true);
        try {
            await profileAPI.deleteAccount();
            showToast('تم حذف الحساب بنجاح', 'success');
            logout();
            navigate('/');
        } catch (error) {
            showToast(error.response?.data?.error || 'فشل حذف الحساب', 'error');
        } finally {
            setIsLoading(false);
            setShowDeleteModal(false);
        }
    };

    return (
        <div className="settings-page">
            <div className="settings-container">
                <div className="settings-header">
                    <button className="back-button" onClick={() => navigate('/chat')}>
                        <FaArrowLeft /> العودة للمحادثة
                    </button>
                    <h1>الإعدادات</h1>
                </div>

                <div className="settings-content">
                    {/* Theme Settings */}
                    <section className="settings-section">
                        <h2 className="section-title">المظهر</h2>
                        <div className="theme-toggle-container">
                            <div className="theme-info">
                                <span className="theme-label">الوضع الحالي</span>
                                <span className="theme-value">
                                    {theme === THEME_MODES.DARK ? 'الوضع الداكن' : 'الوضع الفاتح'}
                                </span>
                            </div>
                            <Button onClick={toggleTheme} variant="secondary">
                                {theme === THEME_MODES.DARK ? <FaSun /> : <FaMoon />}
                                تبديل الوضع
                            </Button>
                        </div>
                    </section>

                    {/* Chat Color Settings */}
                    <section className="settings-section">
                        <h2 className="section-title">لون المحادثة</h2>
                        <div className="color-settings-container">
                            <p className="settings-description">اختر اللون الذي يميز رسائلك في المحادثة</p>

                            <div className="color-options">
                                {[
                                    '#10a37f', // Green (Default)
                                    '#3b82f6', // Blue
                                    '#8b5cf6', // Purple
                                    '#ef4444', // Red
                                    '#f59e0b', // Orange
                                    '#ec4899', // Pink
                                ].map((color) => (
                                    <button
                                        key={color}
                                        className={`color-option ${useThemeStore.getState().userBubbleColor === color ? 'active' : ''}`}
                                        style={{ backgroundColor: color }}
                                        onClick={() => useThemeStore.getState().setUserBubbleColor(color)}
                                        aria-label={`Select color ${color}`}
                                    />
                                ))}

                                <div className="custom-color-picker">
                                    <input
                                        type="color"
                                        value={useThemeStore.getState().userBubbleColor || '#10a37f'}
                                        onChange={(e) => useThemeStore.getState().setUserBubbleColor(e.target.value)}
                                        className="color-input"
                                        title="اختر لوناً مخصصاً"
                                    />
                                    <span className="color-picker-label">مخصص</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Avatar Settings */}
                    <section className="settings-section">
                        <h2 className="section-title">الصورة الشخصية</h2>
                        <div className="avatar-section">
                            <div className="avatar-preview">
                                {avatarPreview || user?.avatar ? (
                                    <img src={avatarPreview || user.avatar} alt="Avatar" />
                                ) : (
                                    <div className="avatar-placeholder">
                                        <FaUser size={48} />
                                    </div>
                                )}
                            </div>
                            <div className="avatar-actions">
                                <input
                                    type="file"
                                    id="avatar-input"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                    style={{ display: 'none' }}
                                />
                                <label htmlFor="avatar-input" className="btn btn-secondary">
                                    <FaUpload /> اختيار صورة
                                </label>
                                {avatarFile && (
                                    <Button onClick={handleUploadAvatar} disabled={isLoading}>
                                        {isLoading ? 'جاري الرفع...' : 'رفع الصورة'}
                                    </Button>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Profile Settings (Students Only) */}
                    {user?.role === USER_ROLES.STUDENT && (
                        <section className="settings-section">
                            <h2 className="section-title">معلومات الحساب</h2>
                            <form className="profile-form" onSubmit={handleUpdateProfile}>
                                <Input
                                    label="الاسم"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                <Input
                                    label="القسم"
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                />
                                <Input
                                    label="المرحلة"
                                    name="stage"
                                    value={formData.stage}
                                    onChange={handleChange}
                                />
                                <Input
                                    label="البريد الإلكتروني"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                                </Button>
                            </form>
                        </section>
                    )}

                    {/* Account Info */}
                    <section className="settings-section">
                        <h2 className="section-title">معلومات الحساب</h2>
                        <div className="account-info">
                            <div className="info-row">
                                <span className="info-label">نوع الحساب:</span>
                                <span className="info-value">
                                    {user?.role === USER_ROLES.STUDENT ? 'طالب' : 'زائر'}
                                </span>
                            </div>
                            {user?.universityId && (
                                <div className="info-row">
                                    <span className="info-label">رقم الجامعة:</span>
                                    <span className="info-value">{user.universityId}</span>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Danger Zone */}
                    <section className="settings-section danger-zone">
                        <h2 className="section-title">منطقة الخطر</h2>
                        <p className="danger-description">
                            حذف الحساب سيؤدي إلى حذف جميع بياناتك ومحادثاتك بشكل نهائي
                        </p>
                        <Button
                            variant="outline"
                            onClick={() => setShowDeleteModal(true)}
                            className="delete-button"
                        >
                            <FaTrash /> حذف الحساب
                        </Button>
                    </section>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="تأكيد حذف الحساب"
            >
                <div className="delete-modal-content">
                    <p>هل أنت متأكد من رغبتك في حذف حسابك؟</p>
                    <p className="warning-text">
                        هذا الإجراء لا يمكن التراجع عنه وسيتم حذف جميع بياناتك نهائياً
                    </p>
                    <div className="modal-actions">
                        <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
                            إلغاء
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleDeleteAccount}
                            disabled={isLoading}
                            className="confirm-delete-btn"
                        >
                            {isLoading ? 'جاري الحذف...' : 'تأكيد الحذف'}
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
