import { useAuthStore } from '../../store/authStore';
import { FaUser, FaRobot } from 'react-icons/fa';
import './MessageBubble.css';

export const MessageBubble = ({ message }) => {
    const isUser = message.role === 'user';
    const { user } = useAuthStore();

    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('ar-SA', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className={`message-row ${isUser ? 'message-user-row' : 'message-ai-row'}`}>
            <div className="message-avatar">
                {isUser ? (
                    user?.avatar ? <img src={user.avatar} alt="User" /> : <div className="avatar-icon user-icon"><FaUser /></div>
                ) : (
                    <div className="avatar-icon ai-icon"><FaRobot /></div>
                )}
            </div>

            <div className="message-content-wrapper">
                {/* Removed sender name to look cleaner like modern AI chats */}
                <div className="message-content">
                    <p className="message-text">{message.content}</p>
                </div>

                <div className="message-footer">
                    {message.from && !isUser && <span className="message-source">{message.from} • </span>}
                    <span className="message-time">{formatTime(message.createdAt)}</span>
                </div>
            </div>
        </div>
    );
};
