import { useState, useRef, useEffect } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import './MessageInput.css';

export const MessageInput = ({ onSend, disabled = false, placeholder = 'اكتب رسالتك هنا...' }) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() && !disabled) {
            onSend(message);
            setMessage('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form className="message-input-container" onSubmit={handleSubmit}>
            <div className="message-input-wrapper">
                <textarea
                    className="message-input"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={placeholder}
                    disabled={disabled}
                    rows={1}
                    style={{ height: 'auto', minHeight: '24px' }}
                // Auto-resize could be added here
                />
                <button
                    type="submit"
                    className="send-button"
                    disabled={disabled || !message.trim()}
                >
                    <FaPaperPlane size={14} />
                </button>
            </div>
        </form>
    );
};
