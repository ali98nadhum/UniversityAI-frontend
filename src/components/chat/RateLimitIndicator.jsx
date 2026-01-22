import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';
import { USER_ROLES } from '../../utils/constants';
import './RateLimitIndicator.css';

export const RateLimitIndicator = () => {
    const { rateLimit } = useChatStore();
    const { user } = useAuthStore();

    if (user?.role !== USER_ROLES.GUEST || !rateLimit) {
        return null;
    }

    const percentage = (rateLimit.remaining / rateLimit.limit) * 100;
    const isLow = percentage < 30;

    return (
        <div className={`rate-limit-indicator ${isLow ? 'low' : ''}`}>
            <div className="rate-limit-text">
                <span>الأسئلة المتبقية: {rateLimit.remaining} من {rateLimit.limit}</span>
            </div>
            <div className="rate-limit-bar">
                <div
                    className="rate-limit-progress"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};
