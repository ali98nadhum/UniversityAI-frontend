import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { Button } from '../common/Button';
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
            <textarea
                className="message-input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={placeholder}
                disabled={disabled}
                rows={1}
            />
            <Button
                type="submit"
                variant="primary"
                disabled={disabled || !message.trim()}
                className="send-button"
            >
                <FaPaperPlane />
            </Button>
        </form>
    );
};
