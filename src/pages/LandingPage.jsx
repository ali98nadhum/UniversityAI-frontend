import { useNavigate } from 'react-router-dom';
import { FaUserGraduate, FaGoogle } from 'react-icons/fa';
import { Button } from '../components/common/Button';
import { authAPI } from '../api/auth';
import './LandingPage.css';


export const LandingPage = () => {
    const navigate = useNavigate();

    const handleGoogleAuth = () => {
        window.location.href = authAPI.getGoogleAuthUrl();
    };

    return (
        <div className="landing-page">
            <div className="landing-container">
                <div className="landing-header">
                    <div className="logo-container">
                        <img src="/logo.png" alt="University Logo" className="university-logo" />
                    </div>
                    <h1 className="landing-title">مرحباً بك في مساعد جامعه <span className='colge-name'>التراث</span> الذكي</h1>
                    <p className="landing-subtitle">
                       بوابتك نحو العالميه
                    </p>
                </div>

                <div className="landing-options">
                    <div className="option-card">
                        <div className="option-icon">
                            <FaUserGraduate size={48} />
                        </div>
                        <h2 className="option-title">تسجيل دخول الطلاب</h2>
                        <p className="option-description">
                            سجل دخولك باستخدام رقم الجامعة للحصول على تجربة كاملة مع حفظ المحادثات
                        </p>
                        <div className="option-buttons">
                            <Button onClick={() => navigate('/login')} variant="primary">
                                تسجيل الدخول
                            </Button>
                            <Button onClick={() => navigate('/register')} variant="outline">
                                إنشاء حساب جديد
                            </Button>
                        </div>
                    </div>

                    <div className="option-divider">
                        <span>أو</span>
                    </div>

                    <div className="option-card">
                        <div className="option-icon">
                            <FaGoogle size={48} />
                        </div>
                        <h2 className="option-title">دخول الزوار</h2>
                        <p className="option-description">
                            استخدم حساب Google للدخول كزائر (محدود بعدد معين من الأسئلة يومياً)
                        </p>
                        <Button onClick={handleGoogleAuth} variant="secondary">
                            <FaGoogle /> المتابعة مع Google
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
