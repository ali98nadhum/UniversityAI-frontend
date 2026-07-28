import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useChatStore } from '../store/chatStore';
import { Navbar } from '../components/layout/Navbar';
import { ConversationList } from '../components/chat/ConversationList';
import { ChatArea } from '../components/chat/ChatArea';
import { MessageInput } from '../components/chat/MessageInput';
import { RateLimitIndicator } from '../components/chat/RateLimitIndicator';
import { showToast } from '../components/common/Toast';
import { USER_ROLES } from '../utils/constants';
import './ChatPage.css';


export const ChatPage = () => {
    const { user } = useAuthStore();
    const { sendMessage, isSending, clearMessages } = useChatStore();
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);

    useEffect(() => {
        // Clear messages for guests on mount
        if (user?.role === USER_ROLES.GUEST) {
            clearMessages();
        }
    }, [user]);

    const handleSendMessage = async (message) => {
        const result = await sendMessage(message);
        if (!result.success) {
            showToast(result.error, 'error');
        }
    };

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="chat-page">
            <Navbar onToggleSidebar={toggleSidebar} />

            <div className="chat-layout">
                {user?.role === USER_ROLES.STUDENT && (
                    <div className={`chat-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                        <ConversationList />
                    </div>
                )}

                <div className="chat-main">
                    <ChatArea />
                    <RateLimitIndicator />
                    <MessageInput
                        onSend={handleSendMessage}
                        disabled={isSending}
                        placeholder={isSending ? 'جاري الإرسال...' : 'اكتب رسالتك هنا...'}
                    />
                </div>
            </div>
        </div>
    );
};
