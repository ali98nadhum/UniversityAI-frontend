import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { showToast } from '../components/common/Toast';
import './LoginPage.css';


export const LoginPage = () => {
    const navigate = useNavigate();
    const { loginStudent, isLoading } = useAuthStore();
    const [formData, setFormData] = useState({
        universityId: '49030840304',
        password: '10002000',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.universityId) newErrors.universityId = 'الرقم الجامعي مطلوب';
        if (!formData.password) newErrors.password = 'كلمة المرور مطلوبة';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const result = await loginStudent(formData);

        if (result.success) {
            showToast('تم تسجيل الدخول بنجاح', 'success');
            navigate('/chat');
        } else {
            showToast(result.error, 'error');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header">
                    <img src="/logo.png" alt="University Logo" className="auth-logo" />
                    <h1 className="auth-title">تسجيل دخول الطلاب</h1>
                    <p className="auth-subtitle">سجل دخولك باستخدام الرقم الجامعي وكلمة المرور</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <Input
                        label="الرقم الجامعي"
                        name="universityId"
                        type="text"
                        placeholder="أدخل الرقم الجامعي"
                        value={formData.universityId}
                        onChange={handleChange}
                        error={errors.universityId}
                    />

                    <Input
                        label="كلمة المرور"
                        name="password"
                        type="password"
                        placeholder="أدخل كلمة المرور"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    <Button type="submit" variant="primary" disabled={isLoading}>
                        {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
                    </Button>
                </form>

                <div className="auth-footer">
                    <p>
                        ليس لديك حساب؟{' '}
                        <Link to="/register" className="auth-link">
                            إنشاء حساب جديد
                        </Link>
                    </p>
                    <Link to="/" className="auth-link">
                        العودة للصفحة الرئيسية
                    </Link>
                </div>
            </div>
        </div>
    );
};
