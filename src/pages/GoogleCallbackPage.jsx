import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Loading } from '../components/common/Loading';

export const GoogleCallbackPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { loginWithGoogle } = useAuthStore();

    useEffect(() => {
        const token = searchParams.get('token');
        const userData = searchParams.get('user');

        if (token && userData) {
            try {
                const user = JSON.parse(decodeURIComponent(userData));
                loginWithGoogle(user, token);
                navigate('/chat');
            } catch (error) {
                console.error('Error parsing user data:', error);
                navigate('/');
            }
        } else {
            navigate('/');
        }
    }, [searchParams, loginWithGoogle, navigate]);

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh'
        }}>
            <Loading text="جاري تسجيل الدخول..." />
        </div>
    );
};
