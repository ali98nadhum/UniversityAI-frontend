import { useEffect, useRef } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useChatStore } from '../../store/chatStore';
import { USER_ROLES } from '../../utils/constants';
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
        <div className={`message-bubble ${isUser ? 'message-user' : 'message-ai'}`}>
            <div className="message-content">
                <p className="message-text">{message.content}</p>
                {message.from && (
                    <span className="message-source">المصدر: {message.from}</span>
                )}
            </div>
            <span className="message-time">{formatTime(message.createdAt)}</span>
        </div>
    );
};
