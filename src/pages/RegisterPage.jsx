import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { showToast } from '../components/common/Toast';
import './LoginPage.css';


export const RegisterPage = () => {
    const navigate = useNavigate();
    const { registerStudent, isLoading } = useAuthStore();
    const [formData, setFormData] = useState({
        universityId: '',
        password: '',
        confirmPassword: '',
        name: '',
        department: '',
        stage: '',
        email: '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.universityId) newErrors.universityId = 'رقم الجامعة مطلوب';
        if (!formData.password) newErrors.password = 'كلمة المرور مطلوبة';
        if (formData.password.length < 6) newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'كلمة المرور غير متطابقة';
        }
        if (!formData.name) newErrors.name = 'الاسم مطلوب';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const { confirmPassword, ...dataToSend } = formData;
        const result = await registerStudent(dataToSend);

        if (result.success) {
            showToast('تم إنشاء الحساب بنجاح', 'success');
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
                    <h1 className="auth-title">إنشاء حساب جديد</h1>
                    <p className="auth-subtitle">املأ البيانات التالية لإنشاء حساب طالب</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <Input
                        label="رقم الجامعة *"
                        name="universityId"
                        type="text"
                        placeholder="أدخل رقم الجامعة"
                        value={formData.universityId}
                        onChange={handleChange}
                        error={errors.universityId}
                    />

                    <Input
                        label="الاسم الكامل *"
                        name="name"
                        type="text"
                        placeholder="أدخل اسمك الكامل"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                    />

                    <div className="form-group">
                        <label className="form-label">القسم</label>
                        <select
                            name="department"
                            className="input-field"
                            value={formData.department}
                            onChange={handleChange}
                            style={{ width: '100%', height: '42px', padding: '0 12px' }}
                        >
                            <option value="">اختر القسم</option>
                            <option value="الصيدلة">الصيدلة</option>
                            <option value="القانون">القانون</option>
                            <option value="اللغة الإنجليزية">اللغة الإنجليزية</option>
                            <option value="علوم الحاسوب">علوم الحاسوب</option>
                            <option value="علوم الأدلة الجنائية">علوم الأدلة الجنائية</option>
                            <option value="الأمن السيبراني">الأمن السيبراني</option>
                            <option value="هندسة تقنيات الحاسوب">هندسة تقنيات الحاسوب</option>
                            <option value="هندسة تكرير النفط و الغاز">هندسة تكرير النفط و الغاز</option>
                            <option value="هندسة الطب الحياتي">هندسة الطب الحياتي</option>
                            <option value="هندسة الطائرات">هندسة الطائرات</option>
                        </select>
                    </div>

                    <Input
                        label="المرحلة"
                        name="stage"
                        type="text"
                        placeholder="مثال: الثالثة"
                        value={formData.stage}
                        onChange={handleChange}
                    />

                    <Input
                        label="البريد الإلكتروني"
                        name="email"
                        type="email"
                        placeholder="example@university.edu"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <Input
                        label="كلمة المرور *"
                        name="password"
                        type="password"
                        placeholder="أدخل كلمة المرور (6 أحرف على الأقل)"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    <Input
                        label="تأكيد كلمة المرور *"
                        name="confirmPassword"
                        type="password"
                        placeholder="أعد إدخال كلمة المرور"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                    />

                    <Button type="submit" variant="primary" disabled={isLoading}>
                        {isLoading ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب'}
                    </Button>
                </form>

                <div className="auth-footer">
                    <p>
                        لديك حساب بالفعل؟{' '}
                        <Link to="/login" className="auth-link">
                            تسجيل الدخول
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



