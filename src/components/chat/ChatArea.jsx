import { useEffect, useRef } from 'react';
import { useChatStore } from '../../store/chatStore';
import { MessageBubble } from './MessageBubble';
import { Loading } from '../common/Loading';
import './ChatArea.css';

export const ChatArea = () => {
    const { messages, isLoading, isSending } = useChatStore();
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="chat-area">
            {messages.length === 0 && !isLoading ? (
                <div className="chat-empty">
                    <h2>مرحباً بك في مساعد الجامعة الذكي</h2>
                    <p>كيف يمكنني مساعدتك اليوم؟</p>
                </div>
            ) : (
                <div className="messages-container">
                    {messages.map((message) => (
                        <MessageBubble key={message.id} message={message} />
                    ))}
                    {isSending && (
                        <div className="typing-indicator">
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            )}
        </div>
    );
};
